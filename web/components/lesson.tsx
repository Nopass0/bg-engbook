"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { LockKeyhole, ArrowLeftRight, Check, CircleHelp, Ellipsis } from "lucide-react";
import { api, RequestError, session, unwrap } from "../lib/api";
import { Button } from "./ui/button";
import Loading from "./loading";
import { RichText, Speak } from "./rich-text";
const fetchLesson = (id: string) => api.chapters({ id }).get().then(unwrap);
export type LessonData = Awaited<ReturnType<typeof fetchLesson>>;
export function Lesson({
  id,
  children,
}: {
  id: string;
  children: (lesson: LessonData) => ReactNode;
}) {
  const token = session((s) => s.token);
  const query = useQuery({
    queryKey: ["lesson", token, id],
    queryFn: () => fetchLesson(id),
  });
  if (query.isPending) return <Loading />;
  if (query.error) {
    const locked =
      query.error instanceof RequestError && query.error.code === "PREMIUM";
    return (
      <section className="page">
        <LockKeyhole />
        <h1>{query.error.message}</h1>
        {locked ? (
          <Link className="button" href="/subscription">
            Открыть подписку
          </Link>
        ) : (
          <Button onClick={() => void query.refetch()}>Повторить</Button>
        )}
      </section>
    );
  }

  if (!query.data) return null;
  return <article className="page lesson">{children(query.data)}</article>;
}
export function Cover({
  lesson,
  image,
  alt,
  align = "center",
}: {
  lesson: LessonData;
  image?: string;
  alt?: string;
  align?: string;
}) {
  return (
    <header className={"lesson-cover " + (!image ? "lesson-cover-text" : "")}>
      {image && (
        <img src={image} alt={alt ?? ""} style={{ objectPosition: align }} />
      )}
      <div>
        <h1 lang="en">{lesson.title}</h1>
        <p>{lesson.rule}</p>
      </div>
    </header>
  );
}
const periods = {
  past: "Прошлое",
  present: "Настоящее",
  future: "Будущее",
} as const;
export function Rule({
  lesson,
  period,
}: {
  lesson: LessonData;
  period?: keyof typeof periods;
}) {
  return (
    <section className="card lesson-rule">
      <h2>Как устроено</h2>
      {period && (
        <div className="timeline" aria-label="Линия времени">
          {Object.entries(periods).map(([key, label]) => (
            <span className={key === period ? "focus" : ""} key={key}>
              {label}
            </span>
          ))}
        </div>
      )}
      <code lang="en" tabIndex={0}>{lesson.formula}</code>
      <p>
        <RichText text={lesson.contrast} />
      </p>
      <small>Ассоциация для памяти · {lesson.memory}</small>
    </section>
  );
}
export function Illustration({
  src,
  alt,
  caption,
  position = "center",
  motionSrc,
}: {
  src: string;
  alt: string;
  caption: string;
  position?: string;
  /** Optional moving illustration; the static src always works. */
  motionSrc?: string;
}) {
  return (
    <figure className={motionSrc ? "lesson-figure lesson-figure-motion" : "lesson-figure"} tabIndex={0} data-engbook-figure>
      <picture>
        {motionSrc && <source srcSet={motionSrc} media="(prefers-reduced-motion: no-preference)" type="image/gif" />}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ objectPosition: position }}
        />
      </picture>
      <figcaption className="figure-caption-actions">
        <span>{caption}</span>
        <button type="button" aria-label="Действия с иллюстрацией" aria-haspopup="menu"
          className="figure-menu-button" data-engbook-context-trigger>
          <Ellipsis size={18} aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
}
export function Compare({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; example: string; hint: string }[];
}) {
  const [current, setCurrent] = useState(0);
  const active = items[current];
  return (
    <section className="card compare">
      <h2>
        <ArrowLeftRight size={19} /> {title}
      </h2>
      <div className="compare-options" aria-label={title}>
        {items.map((item, i) => (
          <Button
            key={item.label}
            variant="ghost"
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      {active && (
        <div className="compare-output" aria-live="polite">
          <Speak text={active.example} />
          <p>{active.hint}</p>
        </div>
      )}
    </section>
  );
}
export function SelfCheck({
  prompt,
  options,
  answer,
  why,
}: {
  prompt: string;
  options: readonly string[];
  answer: string;
  why: string;
}) {
  const [selected, setSelected] = useState<string>();
  return (
    <section className="card compare">
      <h2>
        <CircleHelp size={19} /> Выберите реплику
      </h2>
      <p>{prompt}</p>
      <div className="compare-options">
        {options.map((option) => (
          <Button
            key={option}
            variant="ghost"
            aria-pressed={selected === option}
            onClick={() => setSelected(option)}
          >
            {option}
          </Button>
        ))}
      </div>
      {selected && (
        <p className="compare-output" role="status">
          {selected === answer && <Check size={17} />}{" "}
          {selected === answer ? "Верно. " : "Попробуйте ещё раз. "}
          {why}
        </p>
      )}
    </section>
  );
}
export function Reveal({
  title,
  example,
  explanation,
}: {
  title: string;
  example: string;
  explanation: string;
}) {
  return (
    <details className="card lesson-reveal">
      <summary>{title}</summary>
      <p lang="en">
        <Speak text={example} />
      </p>
      <p>{explanation}</p>
    </details>
  );
}
export { Quiz } from "./quiz";
