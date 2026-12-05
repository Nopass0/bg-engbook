import { copyFile, mkdir, readdir, readFile, rename } from "node:fs/promises";
import { dirname, extname, relative, resolve } from "node:path";
import ts from "typescript";
import grammar from "../../shared/grammar.json";

const root = resolve(import.meta.dir, "../chapters");
const generated = resolve(import.meta.dir, "../lib");
const assets = resolve(import.meta.dir, "../public/chapter-icons");
const rank = Object.keys(grammar);
const pageImports: string[] = [];
const icons = new Set<string>();
const routes: string[] = [];

type Meta = {
  title: string;
  icon: string;
  order?: number;
  lesson?: string;
  tag?: string;
};
type Entry = { meta: Meta; id: string; items?: Entry[] };
async function metadata(
  data: unknown,
  location: string,
  id: string,
): Promise<Meta> {
  if (
    !data ||
    typeof data !== "object" ||
    !("title" in data) ||
    typeof data.title !== "string" ||
    !("icon" in data) ||
    typeof data.icon !== "string"
  ) {
    throw Error("Укажите title и icon в " + id);
  }
  const meta = data as Meta;
  if (
    (meta.order !== undefined && !Number.isFinite(meta.order)) ||
    (meta.lesson !== undefined && typeof meta.lesson !== "string")
  ) {
    throw Error("Проверьте order и lesson в " + id);
  }
  if (meta.icon.startsWith("./")) {
    const base = dirname(location),
      source = resolve(base, meta.icon);
    if (relative(base, source).startsWith(".."))
      throw Error("Иконка должна находиться рядом с " + id);
    const extension = extname(source).toLowerCase();
    if (
      ![".png", ".jpg", ".jpeg", ".webp", ".svg", ".avif"].includes(extension)
    )
      throw Error("Проверьте формат иконки в " + id);
    const asset = resolve(assets, id + extension);
    await mkdir(dirname(asset), { recursive: true });
    await copyFile(source, asset);
    return { ...meta, icon: "/chapter-icons/" + id + extension };
  }
  if (!meta.icon.startsWith("/")) {
    if (!/^[A-Z][a-zA-Z0-9]*$/.test(meta.icon))
      throw Error("Ожидается имя иконки Lucide в " + id);
    icons.add(meta.icon);
  }
  return meta;
}
async function chapterMetadata(location: string) {
  const source = ts.createSourceFile(
    location,
    await readFile(location, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  for (const statement of source.statements) {
    if (
      !ts.isVariableStatement(statement) ||
      !statement.modifiers?.some(
        (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
      )
    )
      continue;
    const chapter = statement.declarationList.declarations.find(
      (declaration) =>
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === "chapter",
    );
    if (
      !chapter?.initializer ||
      !ts.isObjectLiteralExpression(chapter.initializer)
    )
      continue;
    return Object.fromEntries(
      chapter.initializer.properties.map((property) => {
        if (
          !ts.isPropertyAssignment(property) ||
          (!ts.isIdentifier(property.name) &&
            !ts.isStringLiteral(property.name))
        ) {
          throw Error("Ожидаются поля объекта chapter в " + location);
        }
        const value = property.initializer;
        if (ts.isStringLiteral(value)) return [property.name.text, value.text];
        if (ts.isNumericLiteral(value))
          return [property.name.text, Number(value.text)];
        throw Error("Используйте строковые и числовые литералы в " + location);
      }),
    );
  }
  throw Error("Добавьте export const chapter в " + location);
}
async function build(dir: string): Promise<Entry[]> {
  const items: Entry[] = [];
  const entries = await readdir(dir, { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const item of entries) {
    const location = resolve(dir, item.name);
    const id = relative(root, location).replaceAll("\\", "/");
    if (item.isDirectory()) {
      if (item.name.startsWith(".")) continue;
      const config = resolve(location, "config.json");
      const meta = await metadata(
        JSON.parse(await readFile(config, "utf8")),
        config,
        id,
      );
      items.push({ meta, id, items: await build(location) });
      continue;
    }
    if (!item.name.endsWith(".tsx")) continue;
    const slug = id.slice(0, -4);
    const meta = await metadata(
      await chapterMetadata(location),
      location,
      slug,
    );
    pageImports.push(
      JSON.stringify(slug) +
        ": dynamic(() => import(" +
        JSON.stringify("../chapters/" + slug) +
        "))",
    );
    items.push({ meta, id: slug });
    routes.push(slug);
  }
  const order = (entry: Entry) => {
    if (entry.meta.order !== undefined) return entry.meta.order;
    const index = entry.meta.lesson ? rank.indexOf(entry.meta.lesson) : -1;
    return index >= 0 ? index : 999;
  };
  return items.sort((a, b) => order(a) - order(b));
}
const tree = await build(root);
await mkdir(generated, { recursive: true });
const iconList = [...icons].sort().join(", ");
async function writeCatalog(path: string, content: string) {
  const current = Bun.file(path);
  if ((await current.exists()) && (await current.text()) === content) return;
  const temporary = path + "." + crypto.randomUUID() + ".tmp";
  await Bun.write(temporary, content);
  await rename(temporary, path);
}
await writeCatalog(
  resolve(generated, "chapters.generated.ts"),
  "// Generated by scripts/chapters.ts\n" +
    "import dynamic from 'next/dynamic';\nimport type {ComponentType} from 'react';\nimport { " +
    iconList +
    " } from 'lucide-react';\n" +
    "export const chapterIcons={" +
    iconList +
    "};\n" +
    "export type ChapterNode={id:string;meta:{title:string;icon:string;order?:number;lesson?:string;tag?:string};items?:ChapterNode[]};\n" +
    "export const chapters:ChapterNode[]=" +
    JSON.stringify(tree, null, 2) +
    ";\n" +
    "export const pages:Record<string,ComponentType<{id:string}>>={" +
    pageImports.join(",\n") +
    "};\n",
);
await writeCatalog(
  resolve(generated, "chapter-paths.generated.json"),
  JSON.stringify(routes, null, 2) + "\n",
);
