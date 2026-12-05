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
  Compare,
  Illustration,
} from "../../components/lesson";

export const chapter = {
  title: "Future Perfect Continuous",
  icon: "Infinity",
  lesson: "future-perfect-continuous",
  tag: "Plus",
};

export default function FuturePerfectContinuousChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/future-perfect-continuous.webp"
            alt="Преподаватель размышляет о накопленном стаже"
          />
          <GrammarNotes lesson={lesson} />
          <TimeLab
            period="future"
            aspect="perfect-continuous"
            example={lesson.example}
          />
          <Compare
            title="Десять лет работы к июню"
            items={[
              {
                label: "Длительность",
                example: "By June, I’ll have been teaching for ten years.",
                hint: "Считаем, сколько шёл процесс.",
              },
              {
                label: "Результат",
                example: "By June, I’ll have taught my hundredth class.",
                hint: "Считаем завершённые занятия.",
              },
            ]}
          />
          <div className="lesson-pair">
            <Illustration
              src="/art/future-perfect-continuous-detail.webp"
              alt="Полка с журналами и новой отметкой календаря"
              caption="Отметьте в календаре будущий момент, про который говорите."
            />
          </div>
          <Rule lesson={lesson} period="future" />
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
