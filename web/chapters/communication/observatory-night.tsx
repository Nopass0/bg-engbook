"use client";

import { useId, useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import { Cover, Illustration, Lesson, Quiz, Rule, SelfCheck, type LessonData } from "../../components/lesson";
import { RichText, Speak } from "../../components/rich-text";
import styles from "./observatory-night.module.css";

export const chapter = { title: "Ночь в обсерватории: условия и план на всякий случай", icon: "Telescope", tag: "B1", lesson: "observatory-night", order: 11 };
const art = "/art/observatory-night/";

const decisions = [
  { label: "Что отменит план?", voice: "We’ll open the dome unless the clouds get thicker.", image: "unless", alt: "Открытый купол и отметка исключения: плотные облака закрывают проход.", note: "Наблюдаем по плану. Если облака сгустятся, отменим именно наблюдение." },
  { label: "Когда можно?", voice: "We can use the terrace as long as the sky stays clear.", image: "condition", alt: "Зелёный проход на террасу под ясным небом, закрытый проход под облаками.", note: "Не обещайте террасу безусловно: она открыта, только пока ясно." },
  { label: "Что сделать уже сейчас?", voice: "Take a torch in case the path gets dark.", image: "precaution", alt: "Фонарь кладут в рюкзак перед выходом; впереди ещё светлая тропинка.", note: "Берём вещь до выхода, даже если темно так и не станет." },
  { label: "Что сделать позже?", voice: "If the path gets dark, switch on your torch.", image: "trigger", alt: "Темнеет тропинка, затем фонарь даёт луч света.", note: "Фонарь уже у вас. Включаем его, когда потемнеет, а не заранее." },
] as const;

function DecisionBoard() {
  const [selected, setSelected] = useState(0);
  const current = decisions[selected];
  return <section className="card">
    <h2>Пульт наблюдений: что сказать группе?</h2>
    <div role="group" aria-label="Выберите смысл объявления" className={styles.controls}>
      {decisions.map((item, index) => <button type="button" key={item.label} aria-pressed={index === selected}
        onClick={() => setSelected(index)}>{item.label}</button>)}
    </div>
    <div aria-live="polite" className={styles.readout}>
      <img src={art + current.image + ".webp"} alt={current.alt} width={720} height={320} />
      <div><Speak text={current.voice} /><p>{current.note}</p></div>
    </div>
  </section>;
}

function VisitorsDraft({ lesson }: { lesson: LessonData }) {
  const form = lesson.notes?.free;
  const id = useId();
  if (!form || !("example" in form)) return null;
  return <section className="card">
    <h2>Перенесите три решения на пикник</h2>
    <p><RichText text={form.prompt} /></p>
    <label htmlFor={id}>Ваше объявление</label>
    <textarea id={id} rows={4} maxLength={650} className={styles.draft} lang="en" />
    <details><summary>Проверить по критериям</summary>
      <p><RichText text={form.criteria} /></p><Speak text={form.example} />
    </details>
    <p>Самопроверка: черновик не отправляется, XP не начисляется.</p>
  </section>;
}

export default function Chapter({ id }: { id: string }) {
  return <Lesson id={id}>{lesson => <>
    <Cover lesson={lesson} image={art + "cover.webp"} alt="Купол обсерватории на холме и тропинка под ясным и облачным небом." />
    <section className="card">
      <h2>Сцена: облака идут с запада</h2>
      <p>Эллис готовит вечерний сеанс. Посетителей важно не заставить ждать у закрытого купола. К концу главы вы сможете сообщить, что отменяет план, когда можно выйти на террасу и что сделать заранее.</p>
    </section>
    <Illustration src={art + "weather.webp"} motionSrc={art + "weather.gif"} alt="Облака пересекают звёздное поле; видимость из купола сокращается." caption="Основной план можно назвать первым. Затем назовите конкретное исключение: unless the clouds get thicker." />
    <Rule lesson={lesson} />
    <DecisionBoard />
    <GrammarNotes lesson={lesson} />
    <Illustration src={art + "timing.webp"} motionSrc={art + "timing.gif"} alt="Рюкзак с фонарём слева; темнота и включение фонаря появляются дальше на шкале." caption="Фонарь берём до события. Включаем при наступлении события. Это разные инструкции." />
    <SelfCheck prompt="Сообщение до выезда: «Возьмите куртку заранее, вдруг похолодает». Какая фраза передаёт этот смысл?"
      options={["If it gets cold, bring a jacket.", "Bring a jacket in case it gets cold.", "Bring a jacket unless it gets cold."]}
      answer="Bring a jacket in case it gets cold." why="In case объясняет, почему куртка должна быть с вами уже сейчас." />
    <DialoguePractice scenarioId="observatory-night" />
    <section className="card">
      <h2>Шесть выражений для вечернего сеанса</h2>
      <div className={styles.grid}>{lesson.notes?.vocabulary?.map(word =>
        "image" in word && word.image && "example" in word ? <article key={word.term} className={styles.tile}>
          <img src={word.image.src} alt={word.image.alt} width={720} height={320} loading="lazy" />
          <Speak text={word.term} /><p>{word.translation}</p>
          <details><summary>Послушать в контексте</summary><Speak text={word.example} /></details>
        </article> : null
      )}</div>
    </section>
    <MemoryDeck lesson={lesson} />
    <VisitorsDraft lesson={lesson} />
    <Quiz id={id} lesson={lesson} />
  </>}</Lesson>;
}
