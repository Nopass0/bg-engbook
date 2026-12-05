"use client";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "./ui/button";
type Variant = "timeline" | "structure";
export function Diagram({
  lesson,
  variant,
  caption,
}: {
  lesson: string;
  variant: Variant;
  caption: string;
}) {
  const [playing, setPlaying] = useState(true);
  const path = "/diagrams/" + lesson + "-" + variant;
  const label = variant === "timeline" ? "Линия времени" : "Смена формы";
  return (
    <figure className="diagram-figure">
      <picture>
        <source
          media="(prefers-reduced-motion: reduce)"
          srcSet={path + ".webp"}
        />
        <img
          src={path + (playing ? ".gif" : ".webp")}
          width={720}
          height={240}
          loading="lazy"
          alt={label + ": " + caption}
        />
      </picture>
      <figcaption>
        <span>{caption}</span>
        <Button
          type="button"
          variant="ghost"
          className="diagram-play"
          aria-label={playing ? "Остановить анимацию" : "Повторить анимацию"}
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </Button>
      </figcaption>
    </figure>
  );
}
