"use client";
import {
  Cover,
  Illustration,
  Lesson,
  Quiz,
  Reveal,
  Rule,
} from "../../components/lesson";
import {
  GrammarNotes,
  MemoryDeck,
  TimeLab,
  VocabularyPreview,
} from "../../components/grammar-notes";
import { Diagram } from "../../components/diagram";
import { FreePractice } from "../../components/free-practice";

export const chapter = {
  title: "Survival Questions",
  icon: "MapPin",
  tag: "A1",
  lesson: "survival-questions",
  order: 1,
};
export default function Chapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/survival-questions.webp"
            alt="Путешественник уточняет дорогу по карте"
          />
          <div className="lesson-pair">
            <Rule lesson={lesson} />
            <Illustration
              src="/art/survival-questions-detail.webp"
              alt="Пассажир спрашивает о билете у кассы"
              caption="Опишите увиденную ситуацию, используя материал главы."
            />
          </div>
          <Diagram
            lesson={id}
            variant="structure"
            caption="Сравните разные варианты предложения."
          />
          <GrammarNotes lesson={lesson} />
          <Reveal
            title="Послушайте образец"
            example={lesson.example}
            explanation={lesson.contrast}
          />
          <div className="study-tools">
            <MemoryDeck lesson={lesson} />
            <VocabularyPreview lesson={lesson} />
          </div>
          <Diagram
            lesson={id}
            variant="timeline"
            caption="Сориентируйтесь в контексте, прежде чем выбирать формулировку."
          />

          <Quiz id={id} lesson={lesson} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
