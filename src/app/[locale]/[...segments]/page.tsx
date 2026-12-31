import { ContactForm } from "@/components/shared/contact";
import { copy } from "@/lib/contact";
import { Writing } from "@/components/shared/writing";
import { Lab } from "@/components/shared/lab";
import { LabLinks } from "@/components/shared/lab-links";
import { Body } from "@/components/shared/body";
import { labNotes } from "@/lib/lab";
import { Career } from "@/components/shared/career";
import { notFound } from "next/navigation";
import {
  isLocale,
  locales,
  languages,
  home,
  type Locale,
} from "@/lib/i18n/catalog";
import { manifest } from "@/lib/manifest";
import { navigation } from "@/lib/i18n/navigation";
import Image from "next/image";
import { Scene } from "@/components/shared/theme-switcher";
import { features, projects, tr, url } from "@/lib/portfolio";
import { SiteHeader, SiteFooter } from "@/components/shared/navigation";
import { Eyebrow, PageHero } from "@/components/shared/editorial";
import { ProjectPage } from "@/components/shared/project-page";
export const dynamicParams = false;
export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return [];
  return manifest(params.locale).map(({ path }) => ({
    segments: path.split("/").slice(2, -1),
  }));
}
type Props = { params: Promise<{ locale: string; segments: string[] }> };
async function resolve({ params }: Props) {
  const { locale, segments } = await params;
  if (!isLocale(locale)) notFound();
  const item = manifest(locale).find(
    (e) => e.path === home(locale) + segments.join("/") + "/",
  );
  if (!item) notFound();
  return { l: locale as Locale, item };
}
export async function generateMetadata(props: Props) {
  const { item } = await resolve(props);
  return {
    title: item.title + " | ceagah.dev",
    description: item.summary,
    alternates: {
      canonical: item.path,
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [languages[l].lang, item.routes[l]]),
        ),
        "x-default": item.routes["pt-br"],
      },
    },
  };
}
export default async function Page(props: Props) {
  const { l, item } = await resolve(props);
  const { collection, detail, routes } = item;
  const notes = collection === "lab" ? labNotes(l) : [];
  const experiment = detail
    ? notes.find((note) => note.id === item.id)
    : undefined;
  const n = navigation[l];
  const feature = !detail && features.find((f) => f.key === collection);
  const project = projects.find((p) => p.id === item.id);
  const media = feature ? (
    <Scene name={feature.art} alt={feature.alt[l]} />
  ) : project ? (
    <Image
      className="rounded-2xl w-full"
      src={"/images/" + project.id + ".webp"}
      alt={project.alt[l]}
      width={900}
      height={506}
    />
  ) : null;
  const back = (
    <a
      className="go"
      href={detail ? url(l, collection) : home(l) + "#" + collection}
    >
      ← {detail ? n[collection] : n.start}
    </a>
  );
  const contact = collection === "contact";
  return (
    <>
      <SiteHeader locale={l} routes={routes} />
      <main className="wrap py-10" id="content" tabIndex={-1}>
        {back}
        {experiment ? (
          <PageHero label={n.lab} title={item.title} description={item.summary}>
            <p className="font-mono text-primary text-sm">
              {experiment.topics.join(" + ")} · {experiment.status}
            </p>
            <LabLinks
              locale={l}
              title={item.title}
              url={experiment.url}
              repositoryUrl={experiment.repositoryUrl}
            />
          </PageHero>
        ) : (
          <header
            className={
              contact
                ? "pair py-10 md:items-start"
                : media
                  ? "pair py-12 md:py-16"
                  : "py-10"
            }
          >
            <div>
              <Eyebrow>{detail ? n[collection] : "ceagah.dev"}</Eyebrow>
              <h1 className="mt-4 max-w-[22ch] text-[clamp(2.5rem,6vw,5rem)] leading-[1.06] font-bold tracking-tighter">
                {contact ? copy.title[l] : item.title}
              </h1>
              <p className="mt-5 text-xl text-muted-foreground max-w-[56ch]">
                {item.summary}
              </p>
              {contact && (
                <>
                  <p className="my-5">{copy.intro[l]}</p>
                  <a href="https://github.com/Ceagah2" className="go">
                    GitHub ↗
                  </a>
                </>
              )}
              {project && (
                <p className="mt-6 text-primary font-mono text-sm">
                  {project.tag} ·{" "}
                  {
                    tr("Em desenvolvimento", "In development", "En desarrollo")[
                      l
                    ]
                  }
                </p>
              )}
            </div>
            {contact ? <ContactForm locale={l} /> : media}
          </header>
        )}
        {collection === "projects" && <ProjectPage locale={l} item={item} />}
        {collection === "career" && <Career locale={l} />}
        {collection === "writing" && <Writing locale={l} item={item} />}
        {collection === "lab" &&
          (detail ? (
            <Body id={item.id} locale={l} />
          ) : (
            <Lab locale={l} notes={notes} />
          ))}
        <div className="mt-12">{back}</div>
      </main>
      <SiteFooter locale={l} routes={routes} />
    </>
  );
}
