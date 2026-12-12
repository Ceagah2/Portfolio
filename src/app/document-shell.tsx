import { themeInit } from "@/lib/theme";
import { languages, type Locale } from "@/lib/i18n/catalog";
import "@/app/globals.css";
export function DocumentShell({
  locale,
  children,
  initialScript,
}: {
  locale: Locale;
  children: React.ReactNode;
  initialScript?: string;
}) {
  return (
    <html lang={languages[locale].lang} suppressHydrationWarning>
      <head>
        {initialScript && (
          <script dangerouslySetInnerHTML={{ __html: initialScript }} />
        )}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
