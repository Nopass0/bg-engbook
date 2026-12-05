"use client";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { session } from "../lib/api";
export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: false,
            refetchOnWindowFocus: true,
          },
        },
      }),
  );
  const theme = session((s) => s.theme);
  const [menu, setMenu] = useState<{
    left: number;
    top: number;
    text: string;
  } | null>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    const open = (event: MouseEvent) => {
      if (
        (event.target as HTMLElement).closest(
          "input, textarea, [contenteditable]",
        )
      )
        return;
      event.preventDefault();
      setMenu({
        left: Math.max(8, Math.min(event.clientX, innerWidth - 225)),
        top: Math.max(8, Math.min(event.clientY, innerHeight - 110)),
        text: getSelection()?.toString() ?? "",
      });
    };
    const close = () => setMenu(null);
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("contextmenu", open);
    window.addEventListener("click", close);
    window.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("contextmenu", open);
      window.removeEventListener("click", close);
      window.removeEventListener("keydown", key);
    };
  }, []);
  return (
    <QueryClientProvider client={client}>
      {children}
      {menu && (
        <div
          role="menu"
          className="context card"
          style={{ left: menu.left, top: menu.top }}
        >
          <button
            role="menuitem"
            disabled={!menu.text}
            onClick={() => void navigator.clipboard.writeText(menu.text)}
          >
            Копировать выделение
          </button>
          <a role="menuitem" href="/" style={{ padding: "7px" }}>
            На главную
          </a>
        </div>
      )}
    </QueryClientProvider>
  );
}
