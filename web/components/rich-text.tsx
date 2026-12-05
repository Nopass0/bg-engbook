"use client";
import { useState } from "react";
import { LoaderCircle, Volume2 } from "lucide-react";
import { audio } from "../lib/api";

export function Speak({ text }: { text: string }) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <span className="speak-wrap">
      <button
        lang="en"
        type="button"
        className="speak-inline"
        data-engbook-phrase={text}
        aria-label={"Прослушать " + text}
        aria-busy={busy}
        disabled={busy}
        onClick={async () => {
          setError("");
          setBusy(true);
          try {
            await audio(text);
          } catch (error) {
            setError(
              error instanceof Error ? error.message : "Озвучка недоступна",
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        {text}
        {busy ? (
          <LoaderCircle size={14} aria-hidden="true" className="speech-spin" />
        ) : (
          <Volume2 size={14} aria-hidden="true" />
        )}
      </button>
      {error && (
        <small className="speech-error" role="alert">
          {error}
        </small>
      )}
    </span>
  );
}

export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[\[[^\]]+\]\]|\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
        if (part.startsWith("[["))
          return <Speak text={part.slice(2, -2)} key={i} />;
        if (part.startsWith("**"))
          return (
            <strong className="term-highlight" key={i}>
              {part.slice(2, -2)}
            </strong>
          );
        if (part.startsWith("`"))
          return <code key={i}>{part.slice(1, -1)}</code>;
        return part;
      })}
    </>
  );
}
