"use client";

import { useState } from "react";
import { Coffee, Headphones } from "lucide-react";
import { DialoguePractice } from "./practice";
import { scenarios, type ScenarioId } from "./scenarios";
import styles from "./practice.module.scss";

const scenarioIds = Object.keys(scenarios) as ScenarioId[];

export function DialogueHub() {
  const [selected, setSelected] = useState<ScenarioId>("discord-raid");
  return (
    <div className={styles.hub}>
      <header>
        <p className={styles.eyebrow}>Практика • Английский в жизни</p>
        <h1>Диалоги</h1>
        <p className={styles.goal}>Выбирай, что сказать, и смотри, как твоя реплика меняет разговор.</p>
      </header>
      <div role="group" aria-label="Выбери ситуацию" className={styles.selector}>
        {scenarioIds.map((id) => {
          const option = scenarios[id];
          const Icon = option.visual === "discord" ? Headphones : Coffee;
          return (
            <button key={id} type="button" aria-pressed={id === selected} onClick={() => setSelected(id)}>
              <Icon size={19} aria-hidden="true" />
              <span>{option.title}<small>{option.level}</small></span>
            </button>
          );
        })}
      </div>
      <DialoguePractice scenarioId={selected} />
    </div>
  );
}
