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
import { PicturePractice } from "../../components/picture-practice";
export const chapter = {
  title: "Register and Nuance",
  icon: "MessagesSquare",
  tag: "C2",
  lesson: "register-and-nuance",
  order: 4,
};
export default function Chapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/register-and-nuance.webp"
            alt="Разговор коллег и формальная встреча"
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
              src="/art/register-and-nuance-detail.webp"
              alt="Люди беседуют в общественном кафе"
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
          <PicturePractice id={id} />
          <Quiz id={id} lesson={lesson} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
