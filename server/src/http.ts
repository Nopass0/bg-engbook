import { Elysia, t } from "elysia";
import { db } from "@/db";
export const error = t.Object({
  code: t.UnionEnum([
    "INVALID",
    "UNAUTHORIZED",
    "FORBIDDEN",
    "PREMIUM",
    "CONFLICT",
    "NOT_FOUND",
    "UPSTREAM",
    "INTERNAL",
    "TOTP_REQUIRED",
  ]),
  message: t.String(),
});
export type ErrorBody = typeof error.static;
export const errors = {
  400: error,
  401: error,
  403: error,
  404: error,
  409: error,
  422: error,
  500: error,
  503: error,
};
export class ApiError extends Error {
  constructor(
    public statusCode: keyof typeof errors,
    public code: ErrorBody["code"],
    message: string,
  ) {
    super(message);
  }
}
export const hash = (value: string) =>
  new Bun.CryptoHasher("sha256").update(value).digest("hex");
export async function issue(userId: string) {
  const token = crypto.randomUUID() + crypto.randomUUID();
  await db.session.create({
    data: {
      hash: hash(token),
      userId,
      expiresAt: new Date(Date.now() + 7 * 86400_000),
    },
  });
  return { token };
}
export const active = (now = new Date()) => ({
  startsAt: { lte: now },
  endsAt: { gt: now },
});
export const auth = new Elysia({ name: "auth" }).derive(
  { as: "scoped" },
  async ({ headers }) => {
    const token = headers.authorization?.match(/^Bearer (\S+)$/)?.[1];
    const session =
      token &&
      (await db.session.findUnique({
        where: { hash: hash(token) },
        select: {
          hash: true,
          expiresAt: true,
          user: {
            select: {
              id: true,
              role: true,
              subscriptions: { where: active(), take: 1, select: { id: true } },
            },
          },
        },
      }));
    if (!session || session.expiresAt <= new Date())
      throw new ApiError(401, "UNAUTHORIZED", "Войдите в аккаунт");
    const { user } = session;
    return {
      userId: user.id,
      isAdmin: user.role === "ADMIN",
      isSubscriber: user.subscriptions.length > 0,
      sessionHash: session.hash,
    };
  },
);
export function requirePremium(isSubscriber: boolean) {
  if (!isSubscriber)
    throw new ApiError(
      403,
      "PREMIUM",
      "Глава доступна по подписке ENGBOOK Plus",
    );
}
