"use client";
import { useState } from "react";
import {
  AudioLines,
  MessageSquareText,
  ScanSearch,
  Sparkles,
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import type { LessonData } from "./lesson";
import { RichText } from "./rich-text";
import { api, unwrap } from "../lib/api";
import { Button } from "./ui/button";
const modes = [
  ["rule", "Соответствие заданию", Sparkles],
  ["diagnosis", "Где ошибка", ScanSearch],
  ["identify", "Какое время", AudioLines],
] as const;
type Mode = (typeof modes)[number][0];
export function FreePractice({
  id,
  lesson,
}: {
  id: string;
  lesson: LessonData;
}) {
  const [answer, setAnswer] = useState(""),
    [mode, setMode] = useState<Mode>("rule");
  const practice = lesson.notes?.free;
  const judge = useMutation({
    mutationFn: ({ answer, mode }: { answer: string; mode: Mode }) =>
      api.chapters({ id }).feedback.post({ answer, mode }).then(unwrap),
  });
  if (!practice) return null;
  return (
    <section className="card free-practice">
      <div className="section-kicker">
        <MessageSquareText size={18} /> Свободный ответ
      </div>
      <h2>Скажите по-своему</h2>
      <p>
        <RichText text={practice.prompt} />
      </p>
      <div className="decision-modes" aria-label="Что проверить">
        {modes.map(([id, label, Icon]) => (
          <Button
            type="button"
            variant="ghost"
            key={id}
            aria-pressed={mode === id}
            disabled={judge.isPending}
            onClick={() => {
              setMode(id);
              judge.reset();
            }}
          >
            <Icon size={16} />
            {label}
          </Button>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          judge.mutate({ answer: answer.trim(), mode });
        }}
      >
        <label>
          Ваш ответ
          <textarea
            lang="en"
            value={answer}
            rows={3}
            maxLength={600}
            onChange={(event) => {
              setAnswer(event.target.value);
              if (judge.data || judge.error) judge.reset();
            }}
            disabled={judge.isPending}
          />
        </label>
        <div className="free-actions">
          <Button disabled={answer.trim().length < 3 || judge.isPending}>
            <Sparkles size={17} />
            {judge.isPending ? "D3 анализирует…" : "Проверить с D3"}
          </Button>
          <small>Самостоятельная практика без начисления XP</small>
        </div>
        {judge.data && (
          <div
            className="question-feedback"
            data-verdict={judge.data.verdict}
            role="status"
          >
            <strong>{judge.data.title}</strong>
            <span>{judge.data.message}</span>
          </div>
        )}
        {judge.error && (
          <p role="alert">{judge.error.message}. Ваш ответ остался в поле.</p>
        )}
        <details className="self-check">
          <summary>Критерии для самопроверки</summary>
          <p>
            <RichText text={practice.criteria} />
          </p>
        </details>
      </form>
    </section>
  );
}
