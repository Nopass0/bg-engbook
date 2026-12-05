import { SQL } from "bun";
if (
  process.argv.length !== 3 ||
  !/^[a-zA-Z0-9_]{3,32}$/.test(process.argv[2])
) {
  console.error("Использование: dm x admin <логин>");
  process.exit(1);
}
const local = Bun.file(new URL("../.local/dev.env", import.meta.url));
if (!(await local.exists())) throw Error("Сначала запустите dm start");
const password = (await local.text()).match(/^PG_PASSWORD=(.+)$/m)?.[1].trim();
if (!password) throw Error("Локальный пароль PostgreSQL отсутствует");
const db = new SQL(
  "postgresql://engbook:" +
    encodeURIComponent(password) +
    "@127.0.0.1:55432/engbook",
);
try {
  const [user] =
    await db`UPDATE "User" SET role='ADMIN' WHERE login=${process.argv[2].toLowerCase()} RETURNING login`;
  if (!user) throw Error("Пользователь ещё не зарегистрирован");
  console.log("Роль ADMIN назначена:", user.login);
} finally {
  await db.close();
}
