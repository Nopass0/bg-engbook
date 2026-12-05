"use client";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Image as ImageIcon, MousePointer2, Sparkles } from "lucide-react";
import { api, session, unwrap } from "../lib/api";
import { Button } from "./ui/button";
type Point = { x: number; y: number };
type Submission =
  | { kind: "describe"; answer: string }
  | ({ kind: "point" } & Point);
const rows = ["Верхняя", "Средняя", "Нижняя"];
const cols = ["левая", "центральная", "правая"];

export function PicturePractice({ id }: { id: string }) {
  const token = session((state) => state.token);
  const photo = useQuery({
    queryKey: ["picture", token, id],
    queryFn: () => api.chapters({ id }).picture.get().then(unwrap),
  });
  const judge = useMutation({
    mutationFn: (body: Submission) =>
      api.chapters({ id }).picture.post(body).then(unwrap),
  });
  const [mode, setMode] = useState<Submission["kind"]>("describe");
  const [answer, setAnswer] = useState("");
  const [point, setPoint] = useState<Point | null>(null);
  const data = photo.data;
  if (!data) return null;
  const choose = (position: Point) => {
    setPoint(position);
    judge.reset();
  };
  return (
    <section className="card picture-practice">
      <div className="section-kicker">
        <ImageIcon size={19} /> Задание D3 по картинке
      </div>
      <h2>Прочитайте сцену</h2>
      <div className="decision-modes">
        <Button
          variant="ghost"
          type="button"
          disabled={judge.isPending}
          aria-pressed={mode === "describe"}
          onClick={() => {
            setMode("describe");
            judge.reset();
          }}
        >
          Описать сцену
        </Button>
        <Button
          variant="ghost"
          type="button"
          disabled={judge.isPending}
          aria-pressed={mode === "point"}
          onClick={() => {
            setMode("point");
            judge.reset();
          }}
        >
          <MousePointer2 size={16} /> Найти на картинке
        </Button>
      </div>
      <div className="picture-practice-grid">
        <div
          className="picture-surface"
          onClick={(event) => {
            if (mode !== "point" || judge.isPending) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            choose({
              x: (event.clientX - bounds.left) / bounds.width,
              y: (event.clientY - bounds.top) / bounds.height,
            });
          }}
          data-selectable={mode === "point"}
        >
          <img src={data.src} alt={data.alt} loading="lazy" />
          {mode === "point" && point && (
            <span
              className="picture-point"
              style={{ left: point.x * 100 + "%", top: point.y * 100 + "%" }}
              aria-hidden="true"
            />
          )}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (mode === "describe")
              judge.mutate({ kind: mode, answer: answer.trim() });
            else if (point) judge.mutate({ kind: mode, ...point });
          }}
        >
          <p>{mode === "describe" ? data.describe : data.point}</p>
          {mode === "describe" ? (
            <label>
              Ваше описание
              <textarea
                name="description"
                lang="en"
                rows={4}
                value={answer}
                disabled={judge.isPending}
                maxLength={600}
                onChange={(event) => {
                  setAnswer(event.target.value);
                  judge.reset();
                }}
              />
            </label>
          ) : (
            <>
              <span>Нажмите на картинку или выберите область кнопкой.</span>
              <div className="picture-zones" aria-label="Области картинки">
                {rows.flatMap((row, y) =>
                  cols.map((col, x) => (
                    <button
                      type="button"
                      key={row + col}
                      disabled={judge.isPending}
                      aria-pressed={
                        !!point &&
                        Math.min(2, Math.floor(point.x * 3)) === x &&
                        Math.min(2, Math.floor(point.y * 3)) === y
                      }
                      aria-label={row + " " + col + " область"}
                      onClick={() =>
                        choose({ x: (x + 0.5) / 3, y: (y + 0.5) / 3 })
                      }
                    >
                      {y + 1}·{x + 1}
                    </button>
                  )),
                )}
              </div>
            </>
          )}
          <Button
            disabled={
              judge.isPending ||
              (mode === "describe" ? answer.trim().length < 3 : !point)
            }
          >
            <Sparkles size={16} />
            {judge.isPending ? "D3 анализирует…" : "Проверить с D3"}
          </Button>
          {judge.error && <p role="alert">{judge.error.message}</p>}
          {judge.data && (
            <div className="question-feedback" role="status">
              <strong>{judge.data.title}</strong>
              <span>{judge.data.criteria}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
