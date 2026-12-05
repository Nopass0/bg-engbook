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
  title: "Be going to",
  icon: "Route",
  lesson: "going-to",
  tag: "Практика",
};

export default function BegoingtoChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/going-to.webp"
            alt="Чашка накренилась у края стола"
          />
          <GrammarNotes lesson={lesson} />
          <TimeLab period="future" aspect="simple" example={lesson.example} />
          <div className="lesson-pair">
            <Illustration
              src="/art/going-to-detail.webp"
              alt="Подготовка кухни к покраске"
              caption="Отметьте в календаре будущий момент, про который говорите."
            />
          </div>
          <SelfCheck
            prompt="Видите тёмное небо. Как связать прогноз с признаком?"
            options={["It’s going to rain.", "It rained last night."]}
            answer="It’s going to rain."
            why="Признак уже перед глазами, но дождь ещё впереди."
          />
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
