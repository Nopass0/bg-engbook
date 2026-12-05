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
  title: "Academic Hedging",
  icon: "BookMarked",
  tag: "C1",
  lesson: "academic-hedging",
  order: 3,
};
export default function Chapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/academic-hedging.webp"
            alt="Исследователь сравнивает измерения погоды"
          />
          <div className="lesson-pair">
            <Rule lesson={lesson} />
            <Illustration
              src="/art/academic-hedging-detail.webp"
              alt="Руки сортируют карточки с доказательствами"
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
