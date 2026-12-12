import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
type Heading = { label: string; title: ReactNode };
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-sm font-bold uppercase tracking-widest text-primary">
      <span aria-hidden className="w-9 border-t border-current" />
      {children}
    </p>
  );
}
export function PageHero({
  label,
  title,
  description,
  media,
  children,
}: Heading & { description: string; media?: ReactNode; children?: ReactNode }) {
  return (
    <header className="flex flex-col-reverse items-center gap-8 py-12 md:flex-row md:py-20">
      <div className="w-full min-w-0 flex-1">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="mt-6 text-[clamp(2.5rem,6vw,5rem)] leading-none font-bold tracking-tighter">
          {title}
        </h1>
        <p className="my-6 max-w-[42ch] text-lg text-muted-foreground">
          {description}
        </p>
        {children}
      </div>
      {media && <div className="w-full md:w-[52%]">{media}</div>}
    </header>
  );
}
export function SectionHeading({ label, title }: Heading) {
  return (
    <>
      <Eyebrow>{label}</Eyebrow>
      <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
    </>
  );
}
export function ExpandableContent({
  summary,
  children,
}: {
  summary: string;
  children: ReactNode;
}) {
  return (
    <details className="group border-b border-border py-4">
      <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-bold text-primary">
        {summary}
        <ChevronDown
          aria-hidden
          className="shrink-0 group-open:rotate-180 motion-safe:transition-transform"
        />
      </summary>
      <div className="mt-2 max-w-[64ch] text-muted-foreground">{children}</div>
    </details>
  );
}
