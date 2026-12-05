import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./tailwind.css";
import "./theme.scss";
import "./sidebar.scss";
import "./study.scss";
import "./editorial.scss";
import { Providers } from "../components/providers";
export const metadata: Metadata = {
  title: "ENGBOOK — интерактивный учебник",
  description: "Грамматика, практика и словарь английского языка",
  icons: { icon: "/logo.svg" },
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
