"use client";
import { Diagram } from "../../components/diagram";

import {
  GrammarNotes,
  MemoryDeck,
  TimeLab,
  VocabularyPreview,
  DidMagnet,
} from "../../components/grammar-notes";
import { Illustration } from "../../components/lesson";
import { PicturePractice } from "../../components/picture-practice";
import { FreePractice } from "../../components/free-practice";

import { Lesson, Cover, Rule, Quiz, SelfCheck } from "../../components/lesson";

export const chapter = {
  title: "Past Simple",
  icon: "History",
  lesson: "past-simple",
  tag: "База",
};

export default function PastSimpleChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/past-simple.webp"
            alt="Старые билеты и снимки завершившейся поездки"
          />
          <DidMagnet />
          <SelfCheck
            prompt="Экскурсия уже закончилась. Что сказать о ней?"
            options={[
              "We visited the station on Monday.",
              "We have visited the station on Monday.",
            ]}
            answer="We visited the station on Monday."
            why="Назван прошедший день, поэтому здесь нужен Past Simple."
          />
          <div className="lesson-pair">
            <Rule lesson={lesson} period="past" />
            <Illustration
              src="/art/past-simple-detail.webp"
              alt="Человек замечает письмо в почтовом ящике"
              caption="Поставьте каждое завершённое действие на свою отметку времени."
            />
          </div>
          <Diagram
            lesson={id}
            variant="timeline"
            caption="Анимированная схема показывает опорный момент и ход действия."
          />
          <TimeLab period="past" aspect="simple" example={lesson.example} />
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
          <PicturePractice id={id} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
