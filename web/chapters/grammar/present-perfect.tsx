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

import { Lesson, Cover, Rule, Quiz, Compare } from "../../components/lesson";

export const chapter = {
  title: "Present Perfect",
  icon: "CircleCheck",
  lesson: "present-perfect",
};

export default function PresentPerfectChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/present-perfect.webp"
            alt="Пассажир ищет исчезнувший билет в кармане"
          />
          <GrammarNotes lesson={lesson} />
          <Diagram
            lesson={id}
            variant="timeline"
            caption="Анимированная схема показывает опорный момент и ход действия."
          />
          <TimeLab period="present" aspect="perfect" example={lesson.example} />
          <Compare
            title="Что видно сейчас?"
            items={[
              {
                label: "Результат",
                example: "I’ve lost my ticket. Can I get another one?",
                hint: "Вопрос возникает сейчас: билета нет.",
              },
              {
                label: "Указанное прошлое",
                example: "I lost my ticket yesterday.",
                hint: "Yesterday указывает, когда закончилось событие.",
              },
            ]}
          />
          <Rule lesson={lesson} period="present" />
          <Illustration
            src="/art/present-perfect-detail.webp"
            alt="Снимок места, где человек уже побывал"
            caption="Представьте запись в дневнике и укажите, где в этой сцене находится настоящее."
          />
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
