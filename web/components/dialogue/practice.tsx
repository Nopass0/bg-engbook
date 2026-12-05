"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowDownRight, RotateCcw, Undo2 } from "lucide-react";
import { Speak } from "../rich-text";
import { chooseReply, startDialogue, undoReply, type Scenario } from "./model";
import { scenarios, type ScenarioId } from "./scenarios";
import { SceneArt } from "./scene-art";
import styles from "./practice.module.scss";

const endingTitles = {
  resolved: "Цель достигнута",
  compromise: "Нашли другой вариант",
  unresolved: "Договориться не получилось",
} as const;

export function DialoguePractice({ scenarioId }: { scenarioId: ScenarioId }) {
  return <DialogueSession key={scenarioId} scenario={scenarios[scenarioId]} />;
}

function DialogueSession({ scenario }: { scenario: Scenario }) {
  const titleId = useId();
  const nextHeading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const [play, setPlay] = useState(() => startDialogue(scenario));
  const scene = scenario.scenes[play.current];
  const lastChoice = play.history.at(-1)?.reply;

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    nextHeading.current?.focus();
  }, [play]);

  function move(next: typeof play) {
    if (next === play) return;
    moveFocus.current = true;
    setPlay(next);
  }

  return (
    <section className={styles.practice} aria-labelledby={titleId}>
      <SceneArt variant={scenario.visual} />
      <div className={styles.body}>
        <div className={styles.eyebrow}>Тренажёр диалогов <span>{scenario.level}</span></div>
        <h2 id={titleId}>{scenario.title}</h2>
        <p className={styles.goal}>{scenario.goal}</p>
        <div className={styles.journey} aria-live="polite" aria-atomic="true">
          {lastChoice && (
            <aside className={styles.feedback}>
              <p><b>Последствие:</b> {lastChoice.consequence}</p>
              <p><b>Разбор:</b> {lastChoice.note}</p>
            </aside>
          )}
          <h3 ref={nextHeading} tabIndex={-1} className={styles.step}>
            {scene.outcome ? endingTitles[scene.outcome] : `Реплика ${play.history.length + 1}`}
          </h3>
          <p className={styles.situation}>{scene.situation}</p>
          <div className={styles.bubble}>
            <b>{scene.speaker}</b>
            <Speak key={play.current} text={scene.line} />
          </div>
        </div>
        {scene.replies && (
          <div className={styles.replies} role="group" aria-label="Выбери ответ">
            {scene.replies.map((reply) => (
              <button
                key={reply.id}
                className={styles.choice}
                lang="en"
                type="button"
                onClick={() => move(chooseReply(scenario, play, reply.id))}
              >
                <span>{reply.line}</span><ArrowDownRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
        {play.history.length > 0 && (
          <>
            <div className={styles.actions}>
              <button type="button" className="button ghost" onClick={() => move(undoReply(play))}>
                <Undo2 size={16} aria-hidden="true" /> Назад на реплику
              </button>
              <button type="button" className="button ghost" onClick={() => move(startDialogue(scenario))}>
                <RotateCcw size={16} aria-hidden="true" /> Начать заново
              </button>
            </div>
            <details className={styles.transcript}>
              <summary>Твои ответы ({play.history.length})</summary>
              <ol>
                {play.history.map(({ origin, reply }, i) => (
                  <li key={`${i}-${origin}-${reply.id}`}><span lang="en">{reply.line}</span></li>
                ))}
              </ol>
            </details>
          </>
        )}
      </div>
    </section>
  );
}
