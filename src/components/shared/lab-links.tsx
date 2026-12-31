import { ExternalLink } from "lucide-react";
import type { Locale } from "@/lib/i18n/catalog";
import { tr } from "@/lib/portfolio";

export function LabLinks({
  locale: l,
  title,
  path,
  url,
  repositoryUrl,
}: {
  locale: Locale;
  title: string;
  path?: string;
  url?: string;
  repositoryUrl?: string;
}) {
  if (!path && !url && !repositoryUrl) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {path && (
        <a className="go" href={path}>
          {
            tr(
              "Conhecer o experimento",
              "Explore the experiment",
              "Conocer el experimento",
            )[l]
          }
          <span className="sr-only"> · {title}</span>
        </a>
      )}
      {url && (
        <a className="go" href={url} target="_blank" rel="noopener noreferrer">
          {tr("Experimentar", "Try it", "Probar herramienta")[l]}
          <ExternalLink size={16} aria-hidden />
          <span className="sr-only"> · {title}</span>
        </a>
      )}
      {repositoryUrl && (
        <a className="go" href={repositoryUrl}>
          {tr("Ver repositório", "View repository", "Ver repositorio")[l]}
          <span className="sr-only"> · {title}</span>
        </a>
      )}
    </div>
  );
}
