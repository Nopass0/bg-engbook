import { notFound } from "next/navigation";
import { Book } from "../../components/book";
import chapters from "../../lib/chapter-paths.generated.json";
const routes = new Set([
  "",
  "settings",
  "subscription",
  "history",
  "dictionary", "route", "dialogues",
  "admin",
  ...chapters,
]);
export default async function Page({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const path = (await params).path?.join("/") ?? "";
  if (!routes.has(path)) notFound();
  return <Book path={path} />;
}
