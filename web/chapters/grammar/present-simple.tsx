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
  title: "Present Simple",
  icon: "Repeat",
  lesson: "present-simple",
  tag: "База",
};

export default function PresentSimpleChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/present-simple.webp"
            alt="Чашка кофе и утренний свет в кухне"
          />

          <div className="lesson-pair">
            <div className="lesson-stack">
              <Rule lesson={lesson} period="present" />
              <Compare
                title="Распорядок или разовое действие?"
                items={[
                  {
                    label: "Привычка",
                    example: "I take the 8:15 every day.",
                    hint: "Every day подсвечивает повторение.",
                  },
                  {
                    label: "Сегодня",
                    example: "I’m taking the 9:00 today.",
                    hint: "Today здесь обозначает временное исключение.",
                  },
                ]}
              />
            </div>
            <Illustration
              src="/art/present-simple-detail.webp"
              alt="Будничная поездка и расписание"
              caption="Представьте запись в дневнике и укажите, где в этой сцене находится настоящее."
            />
          </div>
          <Diagram
            lesson={id}
            variant="timeline"
            caption="Анимированная схема показывает опорный момент и ход действия."
          />
          <TimeLab period="present" aspect="simple" example={lesson.example} />
          <GrammarNotes lesson={lesson} />
          <Diagram
            lesson={id}
            variant="structure"
            caption="Формы предложения меняются по шагам: утверждение, вопрос, отрицание."
          />
          <div className="study-tools">
            <MemoryDeck lesson={lesson} />
            <VocabularyPreview lesson={lesson} />
          </div>
          <Quiz id={id} lesson={lesson} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
