import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ceagah.dev | Fundação",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
