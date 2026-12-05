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

import { Lesson, Cover, Rule, Quiz, SelfCheck } from "../../components/lesson";

export const chapter = {
  title: "Present Continuous",
  icon: "Activity",
  lesson: "present-continuous",
};

export default function PresentContinuousChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/present-continuous.webp"
            alt="Поезд прибывает к платформе"
          />
          <GrammarNotes lesson={lesson} />
          <TimeLab
            period="present"
            aspect="continuous"
            example={lesson.example}
          />
          <SelfCheck
            prompt="Диктор видит поезд в движении. Что он скажет?"
            options={["The train is arriving.", "The train arrives every day."]}
            answer="The train is arriving."
            why="Сейчас разворачивается конкретное событие."
          />
          <div className="lesson-pair">
            <Rule lesson={lesson} period="present" />
            <Illustration
              src="/art/present-continuous-detail.webp"
              alt="Разговор с другом по видеосвязи"
              caption="Представьте запись в дневнике и укажите, где в этой сцене находится настоящее."
            />
          </div>
          <div className="study-tools">
            <MemoryDeck lesson={lesson} />
            <VocabularyPreview lesson={lesson} />
          </div>
          <div className="diagram-pair">
            <Diagram
              lesson={id}
              variant="timeline"
              caption="Анимированная схема показывает опорный момент и ход действия."
            />
            <Diagram
              lesson={id}
              variant="structure"
              caption="Формы предложения меняются по шагам: утверждение, вопрос, отрицание."
            />
          </div>
          <Quiz id={id} lesson={lesson} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
