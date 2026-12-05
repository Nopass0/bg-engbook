import { Elysia, t } from "elysia";
import { Prisma } from "@prisma/client";
import { authenticator } from "otplib";
import QRCode from "qrcode";
import { db } from "@/db";
import { active, ApiError, auth, errors, issue } from "@/http";

const password = t.String({ minLength: 10, maxLength: 128 });
const credentials = {
  login: t.String({ pattern: "^[a-zA-Z0-9_]{3,32}$" }),
  password,
};
const passwordHash = (value: string) =>
  Bun.password.hash(value, {
    algorithm: "argon2id",
    memoryCost: 19456,
    timeCost: 2,
  });
const invalidLogin = () =>
  new ApiError(401, "UNAUTHORIZED", "Проверьте логин и пароль");
export const accounts = new Elysia({ prefix: "/auth" })
  .guard({ response: errors })
  .post(
    "/register",
    async ({ body }) => {
      const login = body.login.toLowerCase();
      try {
        const user = await db.user.create({
          data: { login, password: await passwordHash(body.password) },
        });
        return issue(user.id);
      } catch (e) {
        if (
          e instanceof Prisma.PrismaClientKnownRequestError &&
          e.code === "P2002"
        )
          throw new ApiError(409, "CONFLICT", "Логин занят");
        throw e;
      }
    },
    { body: t.Object(credentials) },
  )
  .post(
    "/login",
    async ({ body }) => {
      const user = await db.user.findUnique({
        where: { login: body.login.toLowerCase() },
      });
      if (!user || !(await Bun.password.verify(body.password, user.password)))
        throw invalidLogin();
      if (
        user.totpSecret &&
        (!body.code || !authenticator.check(body.code, user.totpSecret))
      )
        throw new ApiError(401, "TOTP_REQUIRED", "Введите код из приложения");
      return issue(user.id);
    },
    {
      body: t.Object({
        ...credentials,
        code: t.Optional(t.String({ pattern: "^\\d{6}$" })),
      }),
    },
  );

const publicProfile = {
  id: true,
  login: true,
  displayName: true,
  role: true,
  level: true,
  xp: true,
  nextLevelXp: true,
  cefr: true,
  avatarType: true,
  subscriptions: { orderBy: { startsAt: "desc" } },
  attempts: { orderBy: { createdAt: "desc" }, take: 100 },
} as const;
export const profile = new Elysia({ prefix: "/me" })
  .use(auth)
  .guard({ response: errors })
  .get("/", async ({ userId, isSubscriber }) => {
    const { totpSecret, ...user } = await db.user.findUniqueOrThrow({
      where: { id: userId },
      select: { ...publicProfile, totpSecret: true },
    });
    return { ...user, isSubscriber, twoFactorEnabled: !!totpSecret };
  })
  .post("/logout", async ({ sessionHash }) => {
    await db.session.deleteMany({ where: { hash: sessionHash } });
    return { ok: true };
  })
  .patch(
    "/",
    async ({ userId, body }) => {
      await db.user.update({ where: { id: userId }, data: body });
      return { ok: true };
    },
    {
      body: t.Object({
        displayName: t.Union([
          t.String({ minLength: 1, maxLength: 50 }),
          t.Null(),
        ]),
      }),
    },
  )
  .get("/avatar", async ({ userId }) => {
    const user = await db.user.findUniqueOrThrow({
      where: { id: userId },
      select: { avatar: true, avatarType: true },
    });
    if (!user.avatar)
      throw new ApiError(404, "NOT_FOUND", "Аватар отсутствует");
    return new Response(new Uint8Array(user.avatar), {
      headers: {
        "Content-Type": user.avatarType!,
        "Cache-Control": "private, no-store",
      },
    });
  })
  .put(
    "/avatar",
    async ({ userId, body: { file } }) => {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const png = [137, 80, 78, 71, 13, 10, 26, 10].every(
        (byte, n) => bytes[n] === byte,
      );
      const jpeg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
      if (!png && !jpeg)
        throw new ApiError(400, "INVALID", "Выберите PNG или JPEG");
      await db.user.update({
        where: { id: userId },
        data: { avatar: bytes, avatarType: png ? "image/png" : "image/jpeg" },
      });
      return { ok: true };
    },
    {
      body: t.Object({
        file: t.File({ maxSize: "2m", type: ["image/png", "image/jpeg"] }),
      }),
    },
  )
  .put(
    "/password",
    async ({ userId, sessionHash, body }) => {
      const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
      if (!(await Bun.password.verify(body.current, user.password)))
        throw invalidLogin();
      await db.$transaction([
        db.user.update({
          where: { id: userId, password: user.password },
          data: { password: await passwordHash(body.next) },
        }),
        db.session.deleteMany({
          where: { userId, hash: { not: sessionHash } },
        }),
      ]);
      return { ok: true };
    },
    { body: t.Object({ current: password, next: password }) },
  )
  .post(
    "/totp/setup",
    async ({ userId, body }) => {
      const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
      if (!(await Bun.password.verify(body.password, user.password)))
        throw invalidLogin();
      if (user.totpSecret)
        throw new ApiError(
          409,
          "CONFLICT",
          "Двухфакторная защита уже подключена",
        );
      const secret = authenticator.generateSecret();
      await db.user.update({
        where: { id: userId },
        data: { pendingTotp: secret },
      });
      return {
        qr: await QRCode.toDataURL(
          authenticator.keyuri(user.login, "ENGBOOK", secret),
        ),
      };
    },
    { body: t.Object({ password }) },
  )
  .post(
    "/totp/confirm",
    async ({ userId, body }) => {
      const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
      if (
        !user.pendingTotp ||
        !authenticator.check(body.code, user.pendingTotp)
      )
        throw new ApiError(400, "INVALID", "Неверный код");
      await db.user.update({
        where: { id: userId, pendingTotp: user.pendingTotp },
        data: { totpSecret: user.pendingTotp, pendingTotp: null },
      });
      return { ok: true };
    },
    { body: t.Object({ code: t.String({ pattern: "^\\d{6}$" }) }) },
  )
  .put(
    "/subscription",
    async ({ userId, body }) => {
      if (process.env.NODE_ENV === "production")
        throw new ApiError(503, "UPSTREAM", "Оплата пока недоступна");
      return db.$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM "User" WHERE id = ${userId} FOR UPDATE`;
        const now = new Date(),
          where = { userId, ...active(now) };
        const existing = await tx.subscription.findFirst({ where });
        if (body.enabled && !existing)
          await tx.subscription.create({
            data: {
              userId,
              startsAt: now,
              endsAt: new Date(+now + 30 * 86400_000),
            },
          });
        if (!body.enabled)
          await tx.subscription.updateMany({ where, data: { endsAt: now } });
        return { isSubscriber: body.enabled };
      });
    },
    { body: t.Object({ enabled: t.Boolean() }) },
  );
export const admin = new Elysia({ prefix: "/admin" })
  .use(auth)
  .guard({ response: errors })
  .get("/overview", async ({ isAdmin }) => {
    if (!isAdmin)
      throw new ApiError(403, "FORBIDDEN", "Требуется роль администратора");
    const [users, subscriptions, attempts] = await Promise.all([
      db.user.count(),
      db.subscription.count({ where: active() }),
      db.attempt.count(),
    ]);
    return { users, subscriptions, attempts };
  });
