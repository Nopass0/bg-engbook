"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowUpRight, BookOpenText, Moon, Sun } from "lucide-react";
import { api, RequestError, session, unwrap } from "../lib/api";
import { Button } from "./ui/button";
export function Auth({ register = false }: { register?: boolean }) {
  const [error, setError] = useState(""),
    [totp, setTotp] = useState(false),
    [busy, setBusy] = useState(false);
  const theme = session((s) => s.theme),
    toggle = session((s) => s.toggleTheme);
  const router = useRouter(),
    cache = useQueryClient();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const input = new FormData(event.currentTarget);
    const credentials = {
      login: String(input.get("login")),
      password: String(input.get("password")),
    };
    try {
      const code = input.get("code")?.toString();
      const response = register
        ? await api.auth.register.post(credentials)
        : await api.auth.login.post({ ...credentials, code });
      cache.clear();
      session.getState().setToken(unwrap(response).token);
      router.replace("/");
    } catch (e) {
      if (e instanceof RequestError && e.code === "TOTP_REQUIRED")
        setTotp(true);
      setError(e instanceof Error ? e.message : "Ошибка входа");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-layout">
      <section className="auth-main">
        <header>
          <Link className="brand" href="/">
            <img src="/logo.svg" alt="" /> ENGBOOK
          </Link>
          <Button variant="ghost" aria-label="Сменить тему" onClick={toggle}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
        </header>
        <form className="auth-form" onSubmit={submit}>
          <p className="eyebrow">
            <BookOpenText size={16} /> Интерактивный учебник
          </p>
          <h1>
            {register ? "Новая глава" : "Английский, который остаётся с вами."}
          </h1>
          <p>
            {register
              ? "Создайте аккаунт, чтобы сохранять прогресс."
              : "Войдите, чтобы продолжить уроки, практику и повторение слов."}
          </p>
          <label>
            Логин
            <input
              name="login"
              required
              autoComplete="username"
              pattern="[a-zA-Z0-9_]{3,32}"
              title="3–32 латинских символа, цифры или подчёркивания"
              placeholder="your_login"
            />
          </label>
          <label>
            Пароль
            <input
              name="password"
              required
              minLength={10}
              maxLength={128}
              type="password"
              autoComplete={register ? "new-password" : "current-password"}
              placeholder="Не меньше 10 символов"
            />
          </label>
          {totp && (
            <label>
              Код из приложения
              <input
                autoComplete="one-time-code"
                name="code"
                required
                inputMode="numeric"
                pattern="[0-9]{6}"
              />
            </label>
          )}
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <Button disabled={busy} type="submit">
            {busy ? "Подождите…" : register ? "Создать аккаунт" : "Войти"}
            <ArrowUpRight size={17} />
          </Button>
          <p>
            {register ? "Уже есть аккаунт?" : "Впервые в ENGBOOK?"}{" "}
            <Link href={register ? "/" : "/register"}>
              {register ? "Войти" : "Зарегистрироваться"}
            </Link>
          </p>
        </form>
      </section>
      <aside className="auth-art" aria-label="Иллюстрация к главе о временах">
        <div>
          <span>ГРАММАТИКА · ВРЕМЕНА</span>
          <h2>
            All in
            <br />
            good time.
          </h2>
        </div>
      </aside>
    </div>
  );
}
