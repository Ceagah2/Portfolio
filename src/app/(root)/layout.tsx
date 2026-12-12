import { DocumentShell } from "@/app/document-shell";
export const metadata = {
  title: "ceagah.dev | Idiomas",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <DocumentShell locale="pt-br">{children}</DocumentShell>;
}
