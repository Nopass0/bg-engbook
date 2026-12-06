"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./playtest-feedback.module.css";

export const chapter = { title: "Игровой плейтест: цель правки и её результат", icon: "Gamepad2", tag: "B1", lesson: "playtest-feedback", order: 12 };
const art = "/art/playtest-feedback/";
const choices = [
  { label: "Коротко: зачем?", voice: "We moved the prompt to make it easier to read.", image: "purpose", alt: "Подсказку переносят в заметное место как запланированную правку.", note: "To make объясняет, зачем правку сделали. Фраза ничего не говорит о повторном тесте." },
  { label: "Кому поможет?", voice: "We added captions so that players could follow the alarm.", image: "audience", alt: "После добавления подписи игроку видно обозначение сигнала.", note: "Команда добавляет подписи, игроки замечают сигнал. Не убирайте второе подлежащее." },
  { label: "Что случилось?", voice: "The alarm was so quiet that two testers missed it.", image: "result", alt: "Две из трёх карточек показывают пропуск негромкого сигнала.", note: "So quiet описывает степень, а вторая часть называет наблюдение, а не цель." },
  { label: "Чего хотели избежать?", voice: "We lowered the music so that the warning wouldn’t get buried.", image: "prevent", alt: "Шкалу громкости музыки снижают, чтобы предупреждение было различимо.", note: "Wouldn’t относится к нежелательному событию, которое правка должна предотвратить." },
] as const;

function PatchBoard() {
  const [selected, setSelected] = useState(0);
  const current = choices[selected];
  return <section className="card">
    <h2>Командная доска: какое сообщение нужно?</h2>
    <div role="group" aria-label="Тип сообщения команде" className={styles.controls}>
      {choices.map((choice, i) => <button type="button" key={choice.label} aria-pressed={i === selected}
        onClick={() => setSelected(i)}>{choice.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={art + current.image + ".webp"} alt={current.alt} width={720} height={320} />
      <div><Speak text={current.voice} /><p>{current.note}</p></div>
    </div>
  </section>;
}

function PatchDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Напишите краткий отчёт к следующему тесту</h2>
    <p><RichText text={form.prompt} /></p>
    <label htmlFor={id}>Ваш черновик</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Проверить по критериям</summary>
      <p><RichText text={form.criteria} /></p><Speak text={form.example} />
    </details>
    <p>Самопроверка: черновик не отправляется, XP не начисляется.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Тёмный игровой интерфейс с выходом и вспыхивающей текстовой подписью сигнала." />
    <section className="card">
      <h2>Сцена: двое не заметили сигнал выхода</h2>
      <p>Три человека проверили один и тот же маршрут. В командном чате хотят написать «проблема решена», но правку ещё не тестировали. Отделите то, что было видно, от цели следующего изменения.</p>
    </section>
    <Illustration src={art + "alarm.webp"} motionSrc={art + "alarm.gif"} alt="По мере приближения к выходу слабый сигнал проходит мимо первых двух отметок игроков." caption="Перед правкой: в одном тесте сигнал не заметили двое из троих. Это наблюдение, не прогноз." />
    <Rule lesson={lesson} />
    <PatchBoard />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "retest.webp"} motionSrc={art + "retest.gif"} alt="Слева появляется подпись предупреждения, справа повторный тест ещё помечен как ожидаемый." caption="Субтитры — цель правки, а не её измеренный результат. Повторите тот же маршрут, чтобы сравнить." />
    <SelfCheck prompt="Правку ещё не проверили. Как сказать, что подписи добавлены ради игроков, не обещая результат?"
      options={["We added so captions that players could read the warning.", "We added captions so that players could read the warning.", "The captions were so clear that everyone read the warning."]}
      answer="We added captions so that players could read the warning." why="So that + players + could называет цель. Вариант everyone read представил бы результат как уже наблюдавшийся." />
    <DialoguePractice scenarioId="playtest-feedback" />
    <section className="card">
      <h2>Шесть выражений для игрового теста</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <PatchDraft lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
