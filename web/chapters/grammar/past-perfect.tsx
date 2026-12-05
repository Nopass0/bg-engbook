"use client";
import { Diagram } from "../../components/diagram";

import {
  GrammarNotes,
  MemoryDeck,
  TimeLab,
  VocabularyPreview,
} from "../../components/grammar-notes";
import { Illustration } from "../../components/lesson";
import { FreePractice } from "../../components/free-practice";

import { Lesson, Cover, Rule, Quiz, Reveal } from "../../components/lesson";

export const chapter = {
  title: "Past Perfect",
  icon: "Rewind",
  lesson: "past-perfect",
};

export default function PastPerfectChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/past-perfect.webp"
            alt="Пассажир приходит после отправления поезда"
          />
          <GrammarNotes lesson={lesson} />
          <Diagram
            lesson={id}
            variant="timeline"
            caption="Анимированная схема показывает опорный момент и ход действия."
          />
          <TimeLab period="past" aspect="perfect" example={lesson.example} />
          <Reveal
            title="Откройте предысторию"
            example="By the time I arrived, the café had closed."
            explanation="Закрытие произошло раньше приезда. Оба события в прошлом, но had closed устанавливает порядок."
          />
          <div className="lesson-pair">
            <Rule lesson={lesson} period="past" />
            <Illustration
              src="/art/past-perfect-detail.webp"
              alt="Двое железнодорожных часов показывают разные моменты"
              caption="Поставьте каждое завершённое действие на свою отметку времени."
            />
          </div>
          <div className="study-tools">
            <MemoryDeck lesson={lesson} />
            <VocabularyPreview lesson={lesson} />
          </div>
          <Diagram
            lesson={id}
            variant="structure"
            caption="Формы предложения меняются по шагам: утверждение, вопрос, отрицание."
          />
          <Quiz id={id} lesson={lesson} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
