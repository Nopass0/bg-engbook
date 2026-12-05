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
  title: "Past Continuous",
  icon: "Film",
  lesson: "past-continuous",
};

export default function PastContinuousChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/past-continuous.webp"
            alt="Ужин в момент отключения света"
          />
          <GrammarNotes lesson={lesson} />
          <TimeLab period="past" aspect="continuous" example={lesson.example} />
          <div className="lesson-pair">
            <Illustration
              src="/art/past-continuous-detail.webp"
              alt="Чтение прерывает звонок телефона"
              caption="Поставьте каждое завершённое действие на свою отметку времени."
            />
          </div>
          <Compare
            title="Фон и короткое событие"
            items={[
              {
                label: "Фон",
                example: "I was reading when the door opened.",
                hint: "Was reading растягивает процесс по временной линии.",
              },
              {
                label: "Событие",
                example: "The door opened while I was reading.",
                hint: "Opened отмечает короткое действие на этом фоне.",
              },
            ]}
          />
          <Rule lesson={lesson} period="past" />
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
