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
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {[16, 32, 48, 192, 512].map((size) => (
          <link
            key={size}
            rel="icon"
            href={`/favicon-${size}.png`}
            type="image/png"
            sizes={`${size}x${size}`}
          />
        ))}
        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
          sizes="180x180"
        />
        {initialScript && (
          <script dangerouslySetInnerHTML={{ __html: initialScript }} />
        )}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
