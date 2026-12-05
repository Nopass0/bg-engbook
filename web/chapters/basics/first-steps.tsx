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
import { PicturePractice } from "../../components/picture-practice";
import { FreePractice } from "../../components/free-practice";

export const chapter = {
  title: "First Steps",
  icon: "Hand",
  tag: "A1",
  lesson: "first-steps",
  order: 0,
};
export default function Chapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/first-steps.webp"
            alt="Встреча в общественной библиотеке"
          />
          <GrammarNotes lesson={lesson} />
          <Diagram
            lesson={id}
            variant="structure"
            caption="Сравните разные варианты предложения."
          />
          <div className="lesson-pair">
            <Rule lesson={lesson} />
            <Illustration
              src="/art/first-steps-detail.webp"
              alt="Люди впервые представляются друг другу"
              caption="Придумайте свою фразу для этой сцены."
            />
          </div>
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
          <PicturePractice id={id} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
