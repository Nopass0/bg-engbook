"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./trail-camera.module.css";

export const chapter = {
  title: "Лесная камера: must have, might have и can’t have",
  icon: "BookOpen", tag: "B2", lesson: "trail-camera", order: 30,
};
const art = "/art/trail-camera/";
const cues = [
  "The battery log shows zero at two fourteen.",
  "The frame is dark, but the lens is hidden.",
  "The camera was in its case at midnight.",
  "The log has no entries after the last clip.",
] as const;

function ClueBoard({ lesson }: { lesson: LessonData }) {
  const [selected, setSelected] = useState(0);
  const patterns = lesson.notes?.patterns ?? [];
  const item = patterns[selected];
  if (!item || !cues[selected] || !("image" in item) || !item.image || typeof item.image !== "object"
    || !("src" in item.image) || typeof item.image.src !== "string"
    || !("alt" in item.image) || typeof item.image.alt !== "string") return null;
  return <section className="card">
    <h2>Проверьте улики перед выводом</h2>
    <p>Выберите карточку, прослушайте улику и сравните степень уверенности в следующей фразе.</p>
    <div className={styles.controls} role="group" aria-label="Улики о прошлой ночи">
      {patterns.map((pattern, i) => <button type="button" key={pattern.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{pattern.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <Illustration src={item.image.src} alt={item.image.alt} caption={item.label} />
      <div><p><Speak text={cues[selected]} /></p><p><Speak text={item.example} /></p>
        <p><RichText text={item.explanation} /></p></div>
    </div>
  </section>;
}

function ExplainTheEvidence({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите вывод для отчёта</h2>
    <p><RichText text={form.prompt} /></p>
    <label htmlFor={id}>Ваш черновик на английском</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Сверить по критериям</summary>
      <p><RichText text={form.criteria} /></p><Speak text={form.example} />
    </details>
    <p>Самопроверка: черновик не отправляется и не приносит XP.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="На берегу реки в сумерках фотоловушка закреплена на сосне; над ней рождается светлая луна." />
    <section className="card">
      <h2>Сцена: почему нет кадров после 02:14?</h2>
      <p>Вы с Ривой проверяете камеру на лесной тропе. Утром есть последний кадр и журнал работы. Один из снимков почти чёрный. Нужно коротко объяснить, что можно сказать точно, а что стоит ещё проверить.</p>
      <Illustration src={art + "station.webp"} alt="На полевом столике камера и открытый блокнот: указаны последний кадр и нулевой заряд." caption="Отметка времени относится к последнему файлу, а не доказывает, что происходило вокруг камеры." />
      <dl className={styles.quick}>
        <div><dt>Журнал сообщает о разряде</dt><dd><Speak text="The battery must have run out at 02:14." /></dd></div>
        <div><dt>У тёмного кадра две версии</dt><dd><Speak text="A branch might have covered the lens." /></dd></div>
      </dl>
    </section>
    <Illustration src={art + "drain-motion.webp"} motionSrc={art + "drain-motion.gif"} alt="Уровень заряда опускается к нулю: после 02:14 на шкале больше нет отметок записи." caption="Must have: причина хорошо согласуется с журналом, а не просто с тем, что пропали кадры." />
    <Rule lesson={lesson} /><ClueBoard lesson={lesson} /><GrammarNotes lesson={lesson} />
    <Illustration src={art + "timeline-motion.webp"} motionSrc={art + "timeline-motion.gif"} alt="Маркер времени движется от полуночи к 01:00: камера появляется на дереве только после второй отметки." caption="Can’t have: снимок из этой камеры не мог появиться до установки, если камера всё это время лежала в ящике." />
    <SelfCheck prompt="Ветка могла закрыть объектив, но этого никто не видел. Как сформулировать версию?" options={["A branch must have covered the lens.", "A branch might have covered the lens.", "A branch might of covered the lens."]} answer="A branch might have covered the lens." why="Might сохраняет неопределённость. После него пишем have, не of." />
    <DialoguePractice scenarioId="trail-camera" />
    <section className="card">
      <h2>Шесть выражений для полевого журнала</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <Illustration src={word.image.src} alt={word.image.alt} caption={word.translation} />
          <Speak text={word.term} />
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} /><ExplainTheEvidence lesson={lesson} /><Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
