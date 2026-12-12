import { SectionPreviews } from "@/components/shared/navigation";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PageHero,
  SectionHeading,
  ExpandableContent,
} from "@/components/shared/editorial";
import { ThemedHero } from "@/components/shared/theme-switcher";
import { translate, type Locale } from "@/lib/i18n/catalog";
export function HomeContent({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <main id="content" tabIndex={-1} className="mx-auto w-[89%] max-w-[1160px]">
      <PageHero
        label={t("label")}
        title={
          <>
            ceagah<span className="text-primary">.dev</span>
          </>
        }
        description={t("intro")}
        media={<ThemedHero alt={t("alt")} />}
      >
        <Button asChild>
          <a href="#componentes">
            {t("explore")} <ArrowDown size={18} aria-hidden />
          </a>
        </Button>
      </PageHero>
      <section className="border-t border-border py-12" id="componentes">
        <SectionHeading label={t("preview")} title={t("components")} />
        <div className="mt-6">
          <ExpandableContent summary={t("themeQuestion")}>
            {t("themeAnswer")}
          </ExpandableContent>
          <ExpandableContent summary={t("keyboard")}>
            {t("keys")}
          </ExpandableContent>
        </div>
      </section>
      <SectionPreviews locale={locale} />
    </main>
  );
}
