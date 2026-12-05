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
  title: "Future Simple",
  icon: "Zap",
  lesson: "future-simple",
};

export default function FutureSimpleChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/future-simple.webp"
            alt="Человек предлагает поднять чужой чемодан"
          />
          <GrammarNotes lesson={lesson} />
          <TimeLab period="future" aspect="simple" example={lesson.example} />
          <SelfCheck
            prompt="Телефон зазвонил, и решение принято прямо сейчас."
            options={["I’ll answer it.", "I answered it."]}
            answer="I’ll answer it."
            why="Will передаёт мгновенное решение или предложение."
          />
          <Illustration
            src="/art/future-simple-detail.webp"
            alt="Неожиданный телефонный звонок"
            caption="Отметьте в календаре будущий момент, про который говорите."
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
