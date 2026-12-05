"use client";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  CalendarDays,
  Camera,
  Check,
  ChevronRight,
  History as HistoryIcon,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  Volume2,
  type LucideIcon,
} from "lucide-react";
import {
  api,
  audio,
  me,
  session,
  unwrap,
  uploadAvatar,
  voices,
  words,
  type Voice,
} from "../lib/api";
import { Button } from "./ui/button";

type User = Awaited<ReturnType<typeof me>>;
const date = (value: string | Date) =>
  new Date(value).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
function PageTitle({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <div className="account-title">
      <span>
        <Icon size={25} />
      </span>
      <h1>{children}</h1>
    </div>
  );
}
function Avatar({ name, url }: { name: string; url?: string }) {
  return (
    <span className="account-avatar">
      {url ? <img src={url} alt="" /> : name[0]?.toUpperCase()}
    </span>
  );
}
const settingsPanels = [
  ["account", "Профиль", UserRound],
  ["voice", "Голос", AudioLines],
  ["security", "Безопасность", ShieldCheck],
] as const;
export function SettingsPage({
  user,
  avatarUrl,
}: {
  user: User;
  avatarUrl?: string;
}) {
  const cache = useQueryClient();
  const [tab, setTab] = useState<(typeof settingsPanels)[number][0]>("account");
  const [name, setName] = useState(user.displayName ?? ""),
    [current, setCurrent] = useState(""),
    [next, setNext] = useState(""),
    [password, setPassword] = useState(""),
    [code, setCode] = useState("");
  const [qr, setQr] = useState(""),
    [message, setMessage] = useState(""),
    [error, setError] = useState(""),
    [uploading, setUploading] = useState(false);
  const voice = session((s) => s.voice),
    setVoice = session((s) => s.setVoice),
    speed = session((s) => s.speed),
    setSpeed = session((s) => s.setSpeed);
  const displayName = user.displayName || user.login;
  function run(job: () => Promise<unknown>) {
    return async (event: FormEvent) => {
      event.preventDefault();
      setError("");
      setMessage("");
      try {
        await job();
        await cache.invalidateQueries({ queryKey: ["profile"] });
        setMessage("Изменения сохранены");
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Не удалось сохранить настройки",
        );
      }
    };
  }
  return (
    <section className="account-page">
      <PageTitle icon={UserRound}>Настройки</PageTitle>
      <div className="account-banner">
        <div className="account-person">
          <Avatar name={displayName} url={avatarUrl} />
          <div>
            <h2>{displayName}</h2>
            <span>
              @{user.login} <span className="account-cefr">{user.cefr}</span>
            </span>
          </div>
        </div>
        <div className="account-progress">
          <div className="account-progress-top">
            <span className="level-pill">
              <Star size={15} /> Уровень {user.level}
            </span>
            <strong>{user.xp} XP</strong>
          </div>
          <progress
            max={100}
            value={user.xp % 100}
            aria-label="Прогресс уровня"
          />
          <small>
            До уровня {user.level + 1} осталось{" "}
            {Math.max(0, user.nextLevelXp - user.xp)} XP
          </small>
        </div>
      </div>
      <div className="account-settings-layout">
        <nav className="account-tabs" aria-label="Разделы настроек">
          {settingsPanels.map(([id, label, Icon]) => (
            <button
              type="button"
              key={id}
              aria-pressed={tab === id}
              onClick={() => {
                setTab(id);
                setError("");
                setMessage("");
              }}
            >
              <Icon size={19} />
              {label}
              <ChevronRight size={16} />
            </button>
          ))}
        </nav>
        <div className="account-panel card" key={tab}>
          {tab === "account" ? (
            <>
              <h2>Публичный профиль</h2>
              <p>Это имя и аватар будут видны в меню ENGBOOK.</p>
              <div className="avatar-editor">
                <Avatar name={displayName} url={avatarUrl} />
                <label className="avatar-pick button ghost">
                  <Camera size={16} />
                  {uploading ? "Загружаем…" : "Загрузить фото"}
                  <input
                    className="sr-only"
                    type="file"
                    accept="image/png,image/jpeg"
                    disabled={uploading}
                    onChange={async (event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      setUploading(true);
                      setMessage("");
                      setError("");
                      try {
                        await uploadAvatar(file);
                        await Promise.all([
                          cache.invalidateQueries({ queryKey: ["avatar"] }),
                          cache.invalidateQueries({ queryKey: ["profile"] }),
                        ]);
                        setMessage("Фото профиля обновлено");
                      } catch (error) {
                        setError(
                          error instanceof Error
                            ? error.message
                            : "Не удалось обновить фото",
                        );
                      } finally {
                        setUploading(false);
                      }
                    }}
                  />
                </label>
                <small>PNG или JPEG, до 2 МБ</small>
              </div>
              <form
                className="account-edit"
                onSubmit={run(() =>
                  api.me
                    .patch({ displayName: name.trim() || null })
                    .then(unwrap),
                )}
              >
                <label>
                  Отображаемое имя
                  <input
                    value={name}
                    maxLength={50}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={user.login}
                  />
                </label>
                <Button>
                  Сохранить имя <ArrowRight size={16} />
                </Button>
              </form>
            </>
          ) : tab === "voice" ? (
            <>
              <h2>Озвучка в уроках</h2>
              <p>
                Этот голос используется для фраз в тексте, в таблицах и в
                словаре.
              </p>
              <div className="voice-options">
                {Object.entries(voices).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className="voice-option"
                    aria-pressed={voice === id}
                    onClick={() => setVoice(id as Voice)}
                  >
                    <AudioLines size={20} />
                    <span>{label}</span>
                    {voice === id && <Check size={16} />}
                  </button>
                ))}
              </div>
              <label className="voice-speed">
                Скорость произношения <output>{speed.toFixed(2)}×</output>
                <input
                  type="range"
                  aria-label="Скорость произношения"
                  min={0.75}
                  max={1.25}
                  step={0.05}
                  value={speed}
                  onChange={(event) => setSpeed(event.target.valueAsNumber)}
                />
              </label>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setError("");
                  void audio("The next train leaves at eight.").catch((error) =>
                    setError(error.message),
                  );
                }}
              >
                <Volume2 size={17} /> Послушать голос
              </Button>
            </>
          ) : (
            <>
              <h2>Безопасность</h2>
              <div className="account-security">
                <form
                  onSubmit={run(async () => {
                    unwrap(await api.me.password.put({ current, next }));
                    setCurrent("");
                    setNext("");
                  })}
                >
                  <h3>
                    <KeyRound size={18} /> Сменить пароль
                  </h3>
                  <label>
                    Текущий пароль
                    <input
                      value={current}
                      onChange={(event) => setCurrent(event.target.value)}
                      type="password"
                      autoComplete="current-password"
                      required
                    />
                  </label>
                  <label>
                    Новый пароль
                    <input
                      value={next}
                      onChange={(event) => setNext(event.target.value)}
                      type="password"
                      autoComplete="new-password"
                      required
                      minLength={10}
                      maxLength={128}
                    />
                  </label>
                  <Button>Обновить пароль</Button>
                </form>
                <div>
                  <h3>
                    <ShieldCheck size={18} /> Google Authenticator
                  </h3>
                  {user.twoFactorEnabled ? (
                    <span className="level-pill">
                      <Check size={15} /> 2FA подключена
                    </span>
                  ) : qr ? (
                    <form
                      onSubmit={run(async () => {
                        unwrap(await api.me.totp.confirm.post({ code }));
                        setQr("");
                        setCode("");
                      })}
                    >
                      <img
                        className="account-qr"
                        width={190}
                        height={190}
                        src={qr}
                        alt="QR для Google Authenticator"
                      />
                      <label>
                        Код из приложения
                        <input
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          required
                          value={code}
                          onChange={(event) => setCode(event.target.value)}
                        />
                      </label>
                      <Button>Подтвердить код</Button>
                    </form>
                  ) : (
                    <form
                      onSubmit={run(async () => {
                        setQr(
                          unwrap(await api.me.totp.setup.post({ password })).qr,
                        );
                        setPassword("");
                      })}
                    >
                      <p>Добавьте одноразовый код ко входу по паролю.</p>
                      <label>
                        Пароль аккаунта
                        <input
                          type="password"
                          autoComplete="current-password"
                          required
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                        />
                      </label>
                      <Button variant="ghost">Получить QR-код</Button>
                    </form>
                  )}
                </div>
              </div>
            </>
          )}
          {message && (
            <div className="account-feedback" role="status">
              <Check size={17} />
              {message}
            </div>
          )}
          {error && (
            <div className="account-feedback error" role="alert">
              {error}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Subscription({ user }: { user: User }) {
  const cache = useQueryClient();
  const change = useMutation({
    mutationFn: (enabled: boolean) =>
      api.me.subscription.put({ enabled }).then(unwrap),
    onSuccess: () => cache.invalidateQueries(),
  });
  const active = user.subscriptions.find(
    (entry) =>
      +new Date(entry.startsAt) <= Date.now() &&
      +new Date(entry.endsAt) > Date.now(),
  );
  return (
    <section className="account-page">
      <PageTitle icon={Sparkles}>Подписка</PageTitle>
      <div className="premium-banner">
        <div>
          <span className="level-pill">
            <Star size={16} /> ENGBOOK Plus
          </span>
          <h2>{active ? "Plus активен" : "Расширьте учебник"}</h2>
          <p>
            {active
              ? "Доступ открыт до " + date(active.endsAt) + "."
              : "Откройте расширенные разборы грамматики и практику для сложных конструкций."}
          </p>
          <Button
            onClick={() => change.mutate(!user.isSubscriber)}
            disabled={change.isPending}
          >
            {change.isPending
              ? "Сохраняем…"
              : active
                ? "Отменить подписку"
                : "Оформить подписку"}
            <ArrowUpRight size={17} />
          </Button>
          {!active && (
            <small>Демо-подписка включается без списания средств.</small>
          )}
          {change.error && <p role="alert">{change.error.message}</p>}
        </div>
        <Star className="premium-mark" aria-hidden="true" />
      </div>
      <section className="card account-panel">
        <h2>История подписок</h2>
        {user.subscriptions.length ? (
          <ul className="account-records">
            {user.subscriptions.map((entry) => (
              <li key={entry.id}>
                <span className="record-icon">
                  <CalendarDays size={18} />
                </span>
                <div>
                  <strong>ENGBOOK Plus</strong>
                  <small>
                    {date(entry.startsAt)} — {date(entry.endsAt)}
                  </small>
                </div>
                <span className="level-pill">
                  {entry.id === active?.id ? "Активна" : "Завершена"}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p>После активации здесь появятся даты периода.</p>
        )}
      </section>
    </section>
  );
}

export function History({ user }: { user: User }) {
  const [onlyPassed, setOnlyPassed] = useState(false);
  const passed = user.attempts.filter(
    (attempt) => attempt.score === attempt.total,
  );
  const knownChapters = new Set(passed.map((attempt) => attempt.chapter));
  const records = onlyPassed ? passed : user.attempts;
  return (
    <section className="account-page">
      <PageTitle icon={HistoryIcon}>История обучения</PageTitle>
      <div className="history-metrics">
        {[
          [user.xp + " XP", "Накопленный опыт"],
          [knownChapters.size, "Пройдено глав"],
          [user.attempts.length, "Последние попытки"],
        ].map(([value, label]) => (
          <div key={label} className="card">
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <section className="card account-panel">
        <div className="history-toolbar">
          <h2>Результаты тестов</h2>
          <Button
            type="button"
            variant="ghost"
            aria-pressed={onlyPassed}
            onClick={() => setOnlyPassed((value) => !value)}
          >
            Только пройденные
          </Button>
        </div>
        {records.length ? (
          <ul className="account-records">
            {records.map((entry) => (
              <li key={entry.id}>
                <span className="record-icon">
                  <Check size={18} />
                </span>
                <div>
                  <strong className="chapter-history-name" lang="en">
                    {entry.chapter.replaceAll("-", " ")}
                  </strong>
                  <small>{date(entry.createdAt)}</small>
                </div>
                <span className="record-score">
                  <progress
                    value={entry.score}
                    max={entry.total}
                    aria-label="Результат"
                  />
                  <strong>
                    {entry.score} / {entry.total}
                  </strong>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="account-empty">
            <p>
              {onlyPassed
                ? "Пройденных тестов пока нет."
                : "Пройдите тест, чтобы увидеть первый результат."}
            </p>
            <Link href="/grammar/present-simple" className="button">
              Открыть первый урок <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>
    </section>
  );
}
export function Admin() {
  const metrics = useQuery({
    queryKey: ["admin", session((s) => s.token)],
    queryFn: () => api.admin.overview.get().then(unwrap),
  });
  return (
    <section className="page">
      <h1>Администрирование</h1>
      {metrics.error && <p role="alert">{metrics.error.message}</p>}
      {metrics.data && (
        <div className="dashboard-grid">
          {(
            [
              ["Пользователи", metrics.data.users],
              ["Активные подписки", metrics.data.subscriptions],
              ["Попытки тестов", metrics.data.attempts],
            ] as const
          ).map(([label, value]) => (
            <div className="card" key={label}>
              <h2>{value}</h2>
              <p>{label}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
export function Dictionary() {
  const token = session((s) => s.token),
    cache = useQueryClient();
  const query = useQuery({
    queryKey: ["words", token],
    queryFn: words,
    refetchInterval: 60_000,
  });
  const [term, setTerm] = useState(""),
    [translation, setTranslation] = useState(""),
    [revealed, setRevealed] = useState(""),
    [notice, setNotice] = useState("");
  const save = useMutation({
    mutationFn: () => api.words.post({ term, translation }).then(unwrap),
    onSuccess: () => {
      setTerm("");
      setTranslation("");
      return cache.invalidateQueries({ queryKey: ["words"] });
    },
  });
  const review = useMutation({
    mutationFn: ({
      id,
      rating,
    }: {
      id: string;
      rating: "Again" | "Hard" | "Good" | "Easy";
    }) => api.words({ id }).review.post({ rating }).then(unwrap),
    onSuccess: () => {
      setRevealed("");
      return cache.invalidateQueries({ queryKey: ["words"] });
    },
  });
  const due =
      query.data?.filter((word) => +new Date(word.due) <= Date.now()) ?? [],
    card = due[0];
  return (
    <section className="page">
      <h1>Словарь</h1>
      <div className="card">
        <h2>Повторение · {due.length} к изучению</h2>
        {card ? (
          <>
            <h3 lang="en">{card.term}</h3>
            {revealed === card.id ? (
              <>
                <p>{card.translation}</p>
                <div className="row">
                  {(
                    [
                      ["Again", "Снова"],
                      ["Hard", "Трудно"],
                      ["Good", "Хорошо"],
                      ["Easy", "Легко"],
                    ] as const
                  ).map(([rating, label]) => (
                    <Button
                      variant="ghost"
                      disabled={review.isPending}
                      key={rating}
                      onClick={() => review.mutate({ id: card.id, rating })}
                    >
                      {label}
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              <Button onClick={() => setRevealed(card.id)}>
                Показать перевод
              </Button>
            )}
          </>
        ) : (
          <p>К повторению пока ничего нет.</p>
        )}
      </div>
      <form
        className="card row"
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate();
        }}
      >
        <label>
          Слово
          <input
            required
            maxLength={150}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>
        <label>
          Перевод
          <input
            required
            maxLength={300}
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
          />
        </label>
        <Button disabled={save.isPending}>Добавить</Button>
      </form>
      {(query.error || save.error || review.error || notice) && (
        <p role="alert">
          {query.error?.message ||
            save.error?.message ||
            review.error?.message ||
            notice}
        </p>
      )}
      <div className="card">
        {query.data?.map((word) => (
          <div className="word row" key={word.id}>
            <strong lang="en">{word.term}</strong>
            <span>{word.translation}</span>
            <small>{date(word.due)}</small>
            <Button
              variant="ghost"
              onClick={() => {
                setNotice("");
                void audio(word.term).catch((e) => setNotice(e.message));
              }}
            >
              Слушать
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
