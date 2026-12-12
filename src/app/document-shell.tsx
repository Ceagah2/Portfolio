import { themeInit } from "@/lib/theme";
import { languages, type Locale } from "@/lib/i18n/catalog";
import "@/app/globals.css";
export function DocumentShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={languages[locale].lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
