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
  Reveal,
  Illustration,
} from "../../components/lesson";

export const chapter = {
  title: "Present Perfect Continuous",
  icon: "Hourglass",
  lesson: "present-perfect-continuous",
};

export default function PresentPerfectContinuousChapter({
  id,
}: {
  id: string;
}) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/present-perfect-continuous.webp"
            alt="Люди стоят с зонтиками в очереди"
          />
          <GrammarNotes lesson={lesson} />
          <TimeLab
            period="present"
            aspect="perfect-continuous"
            example={lesson.example}
          />
          <Rule lesson={lesson} period="present" />
          <Reveal
            title="Откуда у тебя мокрая куртка?"
            example="I’ve been walking in the rain."
            explanation="Мокрая куртка — след недавнего процесса. Само действие могло только что закончиться."
          />
          <div className="lesson-pair">
            <Illustration
              src="/art/present-perfect-continuous-detail.webp"
              alt="Секундомер, книга и мокрый тротуар"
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
