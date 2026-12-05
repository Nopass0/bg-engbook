"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowUpRight,
  BookOpen,
  BookOpenText,
  ChevronDown,
  Clock3,
  House,
  Menu,
  MessagesSquare,
  Moon,
  Settings,
  Shield,
  Star,
  Sun,
  LogOut,
  X,
  LockKeyhole,
  Route as RouteIcon,
} from "lucide-react";
import { api, avatar, me, RequestError, session, unwrap } from "../lib/api";
import {
  chapters,
  pages,
  chapterIcons,
  type ChapterNode,
} from "../lib/chapters.generated";
import { Auth } from "./auth";
import { Button } from "./ui/button";
import {
  SettingsPage,
  Subscription,
  Admin,
  Dictionary,
  History,
} from "./profile";
import Loading from "./loading";
import { DialogueHub } from "./dialogue/hub";
import { JourneyCard, JourneyPage, useJourney } from "./journey";

function ChapterIcon({ name }: { name: string }) {
  if (name.startsWith("/"))
    return <img width="17" height="17" src={name} alt="" />;
  const Icon = chapterIcons[name as keyof typeof chapterIcons] ?? BookOpen;
  return <Icon size={17} />;
}
function ChapterLinks({
  entries,
  path,
  close,
}: {
  entries: ChapterNode[];
  path: string;
  close: () => void;
}) {
  return (
    <>
      {entries.map((entry) =>
        entry.items ? (
          <details key={entry.id} open>
            <summary>
              <ChapterIcon name={entry.meta.icon} />
              {entry.meta.title}
              <ChevronDown className="group-caret" size={15} />
            </summary>
            <div className="chapter-links">
              <ChapterLinks entries={entry.items} path={path} close={close} />
            </div>
          </details>
        ) : (
          <Link
            className={"chapter-link " + (path === entry.id ? "selected" : "")}
            aria-current={path === entry.id ? "page" : undefined}
            href={"/" + entry.id}
            key={entry.id}
            onClick={close}
          >
            <span className="chapter-icon">
              <ChapterIcon name={entry.meta.icon} />
            </span>
            <span className="chapter-label">{entry.meta.title}</span>
            {entry.meta.tag && (
              <span
                className={
                  entry.meta.tag === "Plus"
                    ? "chapter-tag premium-tag"
                    : "chapter-tag"
                }
              >
                {entry.meta.tag}
              </span>
            )}
          </Link>
        ),
      )}
    </>
  );
}

function findChapter(
  items: ChapterNode[],
  path: string,
): { title: string; lesson?: string; group?: string } | undefined {
  for (const item of items) {
    if (item.id === path && !item.items) return item.meta;
    if (item.items) {
      const match = findChapter(item.items, path);
      if (match) return { ...match, group: match.group ?? item.meta.title };
    }
  }
}
export function useProfile() {
  const token = session((s) => s.token);
  return useQuery({
    queryKey: ["profile", token],
    queryFn: me,
    enabled: !!token,
    refetchInterval: 30_000,
  });
}
export function Book({ path }: { path: string }) {
  const [ready, setReady] = useState(false),
    [drawer, setDrawer] = useState(false);
  const token = session((s) => s.token),
    theme = session((s) => s.theme),
    setToken = session((s) => s.setToken),
    toggle = session((s) => s.toggleTheme);
  const journey = useJourney();
  const profile = useProfile(),
    cache = useQueryClient();
  const avatarQuery = useQuery({
    queryKey: ["avatar", token],
    queryFn: avatar,
    enabled: !!profile.data?.avatarType,
  });
  const [avatarUrl, setAvatarUrl] = useState("");
  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    if (!avatarQuery.data) {
      setAvatarUrl("");
      return;
    }
    const url = URL.createObjectURL(avatarQuery.data);
    setAvatarUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [avatarQuery.data]);
  useEffect(() => {
    if (profile.error instanceof RequestError && profile.error.status === 401) {
      cache.clear();
      setToken("");
    }
  }, [profile.error, cache, setToken]);
  if (!ready) return <Loading />;
  if (!token) return <Auth />;
  if (profile.isPending) return <Loading />;
  if (profile.isError)
    return (
      <main className="status-page">
        <h1>Профиль недоступен</h1>
        <p role="alert">{profile.error.message}</p>
        <Button onClick={() => void profile.refetch()}>Повторить</Button>
      </main>
    );
  const user = profile.data;
  const Current = Object.hasOwn(pages, path) ? pages[path] : undefined;
  const chapter = findChapter(chapters, path);
  const close = () => setDrawer(false);
  async function logout() {
    try {
      unwrap(await api.me.logout.post());
      cache.clear();
      setToken("");
      close();
    } catch {
      cache.clear();
      setToken("");
    }
  }
  return (
    <div className="book-layout">
      {drawer && (
        <button className="scrim" aria-label="Закрыть меню" onClick={close} />
      )}
      <aside className={"sidebar " + (drawer ? "drawer-open" : "")}>
        <div className="sidebar-head">
          <Link href="/" className="brand" onClick={close}>
            <img src="/logo.svg" alt="" /> ENGBOOK
          </Link>
          <Button
            className="drawer-close"
            variant="ghost"
            aria-label="Закрыть меню"
            onClick={close}
          >
            <X size={18} />
          </Button>
        </div>
        <nav className="sidebar-nav" aria-label="Разделы">
          <Link
            className={path === "" ? "selected" : ""}
            href="/"
            onClick={close}
          >
            <House size={18} />
            Главная
          </Link>
          <Link
            className={path === "dictionary" ? "selected" : ""}
            href="/dictionary"
            onClick={close}
          >
            <BookOpenText size={18} />
            Словарь
          </Link>
          <Link
            href="/dialogues"
            onClick={close}
            className={path === "dialogues" ? "selected" : ""}
            aria-current={path === "dialogues" ? "page" : undefined}
          >
            <MessagesSquare size={18} aria-hidden="true" />
            Диалоги
          </Link>
          {user.role === "ADMIN" && (
            <Link href="/admin" onClick={close}>
              <Shield size={18} />
              Админка
            </Link>
          )}
          <Link
            href="/route"
            onClick={close}
            className={path === "route" ? "selected" : ""}
          >
            <RouteIcon size={18} />
            Учебный маршрут
          </Link>
          <div className="nav-heading">Учебник</div>
          <ChapterLinks entries={chapters} path={path} close={close} />
        </nav>
        <div className="sidebar-bottom">
          <Link className="plus" href="/subscription" onClick={close}>
            <span className="plus-icon">
              <Star size={16} />
            </span>
            <span>
              ENGBOOK Plus
              <small>
                {user.isSubscriber
                  ? "Подписка активна"
                  : "Дополнительные уроки"}
              </small>
            </span>
            <ArrowUpRight size={15} />
          </Link>

          <details className="profile-menu">
            <summary
              className="profile-trigger"
              aria-label="Открыть меню профиля"
            >
              <span className="profile-identity">
                <span className="avatar">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="" />
                  ) : (
                    (user.displayName || user.login).slice(0, 1).toUpperCase()
                  )}
                </span>
                <span className="profile-name">
                  <strong>{user.displayName || user.login}</strong>
                  <small>
                    {journey.data?.level ?? user.cefr}
                    {user.isSubscriber ? " · Plus" : ""}
                  </small>
                </span>
                <ChevronDown className="profile-caret" size={16} />
              </span>
              <span className="xp">
                <span className="level-pill">
                  <Star size={13} /> Уровень {user.level}
                </span>
                <span>до цели {user.nextLevelXp - user.xp} XP</span>
              </span>
              <progress
                value={user.xp % 100}
                max={100}
                aria-label="Прогресс опыта"
              />
              <small className="xp-total">{user.xp} XP всего</small>
            </summary>
            <div className="profile-actions card">
              <button type="button" onClick={toggle}>
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}{" "}
                {theme === "dark" ? "Светлая тема" : "Тёмная тема"}
              </button>
              <Link
                href="/settings"
                onClick={(event) => {
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open");
                  close();
                }}
              >
                <Settings size={16} /> Настройки
              </Link>
              <Link
                href="/history"
                onClick={(event) => {
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open");
                  close();
                }}
              >
                <Clock3 size={16} /> История обучения
              </Link>
              <Link
                href="/subscription"
                onClick={(event) => {
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open");
                  close();
                }}
              >
                <Star size={16} /> Подписка
              </Link>
              <button onClick={() => void logout()}>
                <LogOut size={16} /> Выйти
              </button>
            </div>
          </details>
        </div>
      </aside>
      <main className="content">
        <header className="topbar">
          <span>
            {chapter
              ? [chapter.group, chapter.title].filter(Boolean).join(" / ")
              : "Личный кабинет"}
          </span>
        </header>
        {Current ? (
          <Current key={path} id={chapter?.lesson ?? path.split("/").at(-1)!} />
        ) : path === "settings" ? (
          <SettingsPage user={user} avatarUrl={avatarUrl} />
        ) : path === "subscription" ? (
          <Subscription user={user} />
        ) : path === "history" ? (
          <History user={user} />
        ) : path === "dictionary" ? (
          <Dictionary />
        ) : path === "dialogues" ? (
          <DialogueHub />
        ) : path === "route" ? (
          <JourneyPage />
        ) : path === "admin" ? (
          <Admin />
        ) : path ? (
          <section className="status-page">
            <h1>Глава не найдена</h1>
            <Link href="/">На главную</Link>
          </section>
        ) : (
          <>
            <section className="dashboard-hero">
              <img
                src="/grammar.webp"
                alt="Часы на железнодорожной платформе"
              />
              <div>
                <p className="eyebrow">
                  Английский · {journey.data?.level ?? user.cefr}
                </p>
                <h1>
                  Ваш английский
                  <br />в своём темпе.
                </h1>
                <Link className="button" href="/route">
                  Открыть учебник <ArrowUpRight size={17} />
                </Link>
              </div>
            </section>
            <JourneyCard />
            <div className="dashboard-grid">
              <Link className="card" href="/dictionary">
                <BookOpenText />
                <h2>Личный словарь</h2>
                <p>Сохраняйте слова и повторяйте их по расписанию.</p>
              </Link>
              <Link className="card" href="/history">
                <Clock3 />
                <h2>История обучения</h2>
                <p>{user.attempts.length} последних попыток</p>
              </Link>
              <Link className="card" href="/subscription">
                <LockKeyhole />
                <h2>ENGBOOK Plus</h2>
                <p>
                  {user.isSubscriber
                    ? "Подписка активна"
                    : "Открыть дополнительные главы"}
                </p>
              </Link>
            </div>
          </>
        )}
      </main>
      <nav className="mobile-nav" aria-label="Основное меню">
        <Link href="/">
          <House />
          Главная
        </Link>
        <Link href="/dictionary">
          <BookOpenText />
          Словарь
        </Link>
        <Link href="/route">
          <BookOpen />
          Уроки
        </Link>
        <button onClick={() => setDrawer((v) => !v)} aria-expanded={drawer}>
          <Menu />
          Меню
        </button>
      </nav>
    </div>
  );
}
