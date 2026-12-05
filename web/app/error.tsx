"use client";
import { Button } from "../components/ui/button";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="status-page">
      <p className="eyebrow">500</p>
      <h1>Не удалось открыть страницу</h1>
      <Button onClick={reset}>Повторить</Button>
    </main>
  );
}
