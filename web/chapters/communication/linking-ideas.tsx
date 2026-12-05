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
  title: "Linking Ideas",
  icon: "GitMerge",
  tag: "B1",
  lesson: "linking-ideas",
  order: 2,
};
export default function Chapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/linking-ideas.webp"
            alt="Дорожки сходятся на пешеходном мосту"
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
              src="/art/linking-ideas-detail.webp"
              alt="Обсуждение двух идей у информационной доски"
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
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
