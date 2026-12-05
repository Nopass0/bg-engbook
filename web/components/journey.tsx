"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, Check, Route } from "lucide-react";
import { api, session, unwrap } from "../lib/api";

export function useJourney() {
  const token = session((state) => state.token);
  return useQuery({
    queryKey: ["progress", token],
    queryFn: () => api.progress.get().then(unwrap),
    enabled: !!token,
  });
}

export function JourneyCard() {
  const { data, error } = useJourney();
  if (error)
    return (
      <div className="card">
        <p role="alert">{error.message}</p>
        <Link href="/route">Учебный маршрут</Link>
      </div>
    );
  if (!data) return null;
  return (
    <section className="card journey-card">
      <div className="section-kicker">
        <Route size={18} /> Маршрут A1–C2
      </div>
      <h2>{data.next ? "Продолжить обучение" : "Основной маршрут завершён"}</h2>
      <p>
        {data.next ? (
          <>
            {data.level} · Следующая глава <strong>{data.next.title}</strong>
          </>
        ) : (
          "Вы можете вернуться к любому уроку и повторить упражнения."
        )}
      </p>
      <progress aria-label="Пройдено глав" max={data.total} value={data.done} />
      <small>
        {data.done} из {data.total} основных глав
      </small>
      <div className="row">
        {data.next && (
          <Link className="button" href={"/" + data.next.path}>
            Открыть урок <ArrowRight size={16} />
          </Link>
        )}
        <Link className="button ghost" href="/route">
          Весь маршрут
        </Link>
      </div>
    </section>
  );
}

export function JourneyPage() {
  const { data, error } = useJourney();
  if (error)
    return (
      <section className="page">
        <h1>Учебный маршрут</h1>
        <p role="alert">{error.message}</p>
      </section>
    );
  return (
    <section className="account-page">
      <div className="account-title">
        <span>
          <Route size={24} />
        </span>
        <h1>Учебный маршрут</h1>
      </div>
      <p>
        Шесть ступеней от первых реплик до сложной аргументации. Маршрут
        учитывает результаты встроенных тестов.
      </p>
      <JourneyCard />
      {data?.stages.map((stage) => (
        <section className="card route-stage" key={stage.level}>
          <span className="level-pill">{stage.level}</span>
          <h2>{stage.title}</h2>
          <p>{stage.goal}</p>
          <ul className="account-records">
            {stage.chapters.map((chapter) => (
              <li key={chapter.id}>
                <span className="record-icon">
                  {chapter.complete ? (
                    <Check size={17} />
                  ) : (
                    <BookOpen size={17} />
                  )}
                </span>
                <Link href={"/" + chapter.path} lang="en">
                  {chapter.title}
                </Link>
                {chapter.complete ? (
                  <small>Пройдено</small>
                ) : (
                  <Link
                    href={"/" + chapter.path}
                    aria-label={"Открыть " + chapter.title}
                  >
                    <ArrowRight size={17} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
