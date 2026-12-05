"use client";

import { useState } from "react";
import { DialoguePractice } from "../../components/dialogue/practice";
import { FreePractice } from "../../components/free-practice";
import { GrammarNotes, MemoryDeck } from "../../components/grammar-notes";
import {
  Compare,
  Cover,
  Illustration,
  Lesson,
  Quiz,
  Rule,
  SelfCheck,
  type LessonData,
} from "../../components/lesson";
import { Speak } from "../../components/rich-text";
import styles from "./discord-chat.module.css";

export const chapter = {
  title: "Discord Chat English",
  icon: "MessageCircle",
  tag: "A2",
  lesson: "discord-chat",
  order: 1,
};
const media = "/art/discord-chat/";

function AnimatedScene({
  file,
  alt,
  caption,
}: {
  file: "sound" | "plans";
  alt: string;
  caption: string;
}) {
  return (
    <figure className={styles.scene}>
      <picture>
        <source
          srcSet={media + file + ".gif"}
          media="(prefers-reduced-motion: no-preference)"
          type="image/gif"
        />
        <img
          src={media + file + ".webp"}
          alt={alt}
          loading="lazy"
        />
      </picture>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function IllustratedPatterns({ lesson }: { lesson: LessonData }) {
  const [current, setCurrent] = useState(0);
  const patterns = lesson.notes?.patterns;
  const active = patterns?.[current];
  if (!active || !patterns || !("image" in active) || !active.image) return null;

  return (
    <section className="card">
      <h2>Выберите задачу в чате</h2>
      <p>Кнопки меняют ситуацию и показывают подходящую конструкцию.</p>
      <div className={styles.switches} aria-label="Ситуации в чате" role="group">
        {patterns.map((pattern, i) => (
          <button
            key={pattern.label}
            type="button"
            className={styles.switch}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            {pattern.label}
          </button>
        ))}
      </div>
      <div className={styles.pattern} aria-live="polite">
        <img src={active.image.src} alt={active.image.alt} loading="lazy" />
        <div>
          <strong>{active.label}</strong>
          <p><Speak text={active.example} /></p>
        </div>
      </div>
    </section>
  );
}

function IllustratedWords({ lesson }: { lesson: LessonData }) {
  const words = lesson.notes?.vocabulary;
  if (!words?.length) return null;
  return (
    <section className="card">
      <h2>Шесть выражений для живого чата</h2>
      <p>Откройте карточку, чтобы увидеть пример. Пройдите тест верно, чтобы сохранить выражения в словаре для повторения.</p>
      <div className={styles.deck}>
        {words.map((word) => {
          if (!("image" in word) || !word.image || !("example" in word)) return null;
          return (
            <article key={word.term} className={styles.word}>
              <img
                src={word.image.src}
                alt={word.image.alt}
                loading="lazy"
                width={480}
                height={270}
              />
              <div className={styles.wordBody}>
                <Speak text={word.term} />
                <p>{word.translation}</p>
                <details>
                  <summary>Пример в чате</summary>
                  <p><Speak text={word.example} /></p>
                </details>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function Chapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image={media + "cover.webp"}
            alt="В тёмном интерфейсе голосового чата два участника проверяют связь перед игрой."
            align="right center"
          />
          <section className="card">
            <h2>Сцена: до игры десять минут</h2>
            <p>Вы переписываетесь с новой командой. У всех разные часовые пояса, а голос вдруг пропадает. Цель главы: проверить связь, ясно попросить о помощи и подтвердить время. Пригодятся простые вопросы с <strong>can</strong> и основные формы глаголов. Это дополнительная практика A2, она не меняет обязательный маршрут.</p>
          </section>
          <div className="lesson-pair">
            <Rule lesson={lesson} />
            <Illustration
              src={media + "modals.webp"}
              alt="Просьба разбита на блоки Could, you, resend, the link; под первым и третьим отмечена связь."
              caption="Между could и resend стоит адресат you; перед resend не добавляется to."
            />
          </div>
          <Compare
            title="Одна проблема, три ответа"
            items={[
              { label: "Проверить звук", example: "Can you hear me now?", hint: "Это вопрос о том, слышит ли вас собеседник." },
              { label: "Попросить знакомого", example: "Can you resend the link?", hint: "Подходит для обычной просьбы в знакомой команде." },
              { label: "Попросить модератора", example: "Could you resend the link, please?", hint: "Чуть более косвенная просьба; модальный глагол не про прошлое." },
            ]}
          />
          <AnimatedScene
            file="sound"
            alt="Два участника проверяют слышимость; ответ подтверждает, что звук вернулся."
            caption="Движение волны показывает, что связь работает; реплика ответа подтверждает результат."
          />
          <GrammarNotes lesson={lesson} />
          <IllustratedPatterns lesson={lesson} />
          <SelfCheck
            prompt="Первый поворот: вы уже попросили включить микрофон, но звук продолжает обрываться. Как сохранить разговор?"
            options={["Could you to unmute?", "Let’s switch to text.", "Are we still on for Friday?"]}
            answer="Let’s switch to text."
            why="Голосовой канал не работает, поэтому теперь полезнее предложить другой способ связи."
          />
          <AnimatedScene
            file="plans"
            alt="В чате спрашивают, в силе ли пятница, а затем подтверждают 19:00 UTC."
            caption="После уточнения UTC карточка становится подтверждённой. Одного «в семь» было бы недостаточно."
          />
          <DialoguePractice scenarioId="discord-raid" />
          <MemoryDeck lesson={lesson} />
          <IllustratedWords lesson={lesson} />
          <Quiz id={id} lesson={lesson} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
