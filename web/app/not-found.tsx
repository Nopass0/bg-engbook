import Link from "next/link";
export default function NotFound() {
  return (
    <main className="status-page">
      <p className="eyebrow">404</p>
      <h1>Страница потерялась</h1>
      <Link className="button" href="/">
        Вернуться в ENGBOOK
      </Link>
    </main>
  );
}
