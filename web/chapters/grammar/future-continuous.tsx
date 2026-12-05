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

import { Lesson, Cover, Rule, Quiz, Compare } from "../../components/lesson";

export const chapter = {
  title: "Future Continuous",
  icon: "Plane",
  lesson: "future-continuous",
};

export default function FutureContinuousChapter({ id }: { id: string }) {
  return (
    <Lesson id={id}>
      {(lesson) => (
        <>
          <Cover
            lesson={lesson}
            image="/art/future-continuous.webp"
            alt="Крыло самолёта и облака во время полёта"
          />
          <GrammarNotes lesson={lesson} />
          <Diagram
            lesson={id}
            variant="structure"
            caption="Формы предложения меняются по шагам: утверждение, вопрос, отрицание."
          />
          <TimeLab
            period="future"
            aspect="continuous"
            example={lesson.example}
          />
          <div className="lesson-pair">
            <Rule lesson={lesson} period="future" />
            <Illustration
              src="/art/future-continuous-detail.webp"
              alt="Стол для экзамена и часы"
              caption="Отметьте в календаре будущий момент, про который говорите."
            />
          </div>
          <Compare
            title="Событие и процесс завтра"
            items={[
              {
                label: "Решение",
                example: "I’ll call you at eight.",
                hint: "Обещание позвонить в указанный час.",
              },
              {
                label: "В процессе",
                example: "I’ll be flying at eight.",
                hint: "В указанный час полёт уже будет идти.",
              },
            ]}
          />
          <div className="study-tools">
            <MemoryDeck lesson={lesson} />
            <VocabularyPreview lesson={lesson} />
          </div>
          <Quiz id={id} lesson={lesson} />
          <FreePractice id={id} lesson={lesson} />
        </>
      )}
    </Lesson>
  );
}
