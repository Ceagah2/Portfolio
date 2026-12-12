import { themeInit } from "@/lib/theme";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ceagah.dev | Fundação",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <header>
          <ThemeSwitcher />
        </header>
        {children}
      </body>
    </html>
  );
}
