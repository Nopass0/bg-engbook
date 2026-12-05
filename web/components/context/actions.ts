export type ContextAction =
  | { id: "copy"; label: string; value: string }
  | { id: "open"; label: string; value: string }
  | { id: "speak"; label: string; value: string };

export type ContextSubject =
  | { kind: "phrase" | "code"; text: string }
  | { kind: "link" | "image"; text: string; url: string }
  | { kind: "selection"; text: string };

export function contextActions(subject: ContextSubject, base: string): ContextAction[] {
  const { kind } = subject;
  const label = subject.text.trim();
  if (kind === "phrase") {
    return label ? [
      { id: "speak", label: "Прослушать фразу", value: label },
      { id: "copy", label: "Копировать фразу", value: label },
    ] : [];
  }
  if (kind === "link" || kind === "image") {
    let url: URL;
    try {
      url = new URL(subject.url, base);
    } catch {
      return [];
    }
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return [];
    const object = kind === "image" ? "иллюстрацию" : "ссылку";
    return [
      { id: "open", label: "Открыть " + object + " в новой вкладке", value: url.href },
      { id: "copy", label: "Копировать адрес", value: url.href },
    ];
  }
  return label ? [{ id: "copy", label: kind === "code" ? "Копировать формулу" : "Копировать выделение", value: label }] : [];
}
