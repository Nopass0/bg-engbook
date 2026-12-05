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
  title: "Future Perfect",
  icon: "Flag",
  lesson: "future-perfect",
};

export default function FuturePerfectChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/future-perfect.webp"
            alt="Стол накрыт до прихода гостей"
          />
          <Rule lesson={lesson} period="future" />
          <Reveal
            title="Сдвиньте точку отсчёта"
            example="By the time you arrive, we will have set the table."
            explanation="Ориентир — ваше прибытие. Накрытый стол будет готов к этому моменту."
          />
          <Illustration
            src="/art/future-perfect-detail.webp"
            alt="Готовый отчёт и дата в календаре"
            caption="Отметьте в календаре будущий момент, про который говорите."
          />
          <Diagram
            lesson={id}
            variant="timeline"
            caption="Анимированная схема показывает опорный момент и ход действия."
          />
          <TimeLab period="future" aspect="perfect" example={lesson.example} />
          <GrammarNotes lesson={lesson} />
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
