import { DocumentShell } from "@/app/document-shell";
import { homeMetadata } from "@/app/home-metadata";
import { SiteHeader, SiteFooter } from "@/components/shared/navigation";

export const metadata = homeMetadata("pt-br");
// Static export: only the unlocalized entry runs this before first paint.
// Explicit locale URLs never redirect or overwrite a manual choice.
const initialScript = `(()=>{
let locale
try { locale=localStorage.getItem("ceagah.locale") } catch {}
if(!["pt-br","en","es"].includes(locale)){
  const match=(navigator.languages?.length?navigator.languages:[navigator.language])
    .map(tag=>tag.toLowerCase().split("-")[0])
    .find(code=>["pt","en","es"].includes(code))
  locale=match==="en"||match==="es"?match:"pt-br"
}
location.replace("/"+locale+"/"+location.search+location.hash)
})()`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocumentShell locale="pt-br" initialScript={initialScript}>
      <SiteHeader locale="pt-br" />
      {children}
      <SiteFooter locale="pt-br" />
    </DocumentShell>
  );
}
