"use client";
import { Diagram } from "../../components/diagram";

import {
  GrammarNotes,
  MemoryDeck,
  TimeLab,
  VocabularyPreview,
} from "../../components/grammar-notes";
import { FreePractice } from "../../components/free-practice";

import {
  Lesson,
  Cover,
  Rule,
  Quiz,
  SelfCheck,
  Illustration,
} from "../../components/lesson";

export const chapter = {
  title: "Past Perfect Continuous",
  icon: "TimerReset",
  lesson: "past-perfect-continuous",
};

export default function PastPerfectContinuousChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/past-perfect-continuous.webp"
            alt="Люди ждали автобус под дождём"
          />
          <GrammarNotes lesson={lesson} />
          <TimeLab
            period="past"
            aspect="perfect-continuous"
            example={lesson.example}
          />
          <Rule lesson={lesson} period="past" />
          <div className="lesson-pair">
            <Illustration
              src="/art/past-perfect-continuous-detail.webp"
              alt="Уставший механик рядом с инструментами и часами"
              caption="Поставьте каждое завершённое действие на свою отметку времени."
            />
          </div>
          <SelfCheck
            prompt="Рабочие устали к концу смены. Объясните почему."
            options={[
              "They had been lifting boxes all day.",
              "They have been lifting boxes since Monday.",
            ]}
            answer="They had been lifting boxes all day."
            why="Длительность отсчитывается до момента в прошлом — конца смены."
          />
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
