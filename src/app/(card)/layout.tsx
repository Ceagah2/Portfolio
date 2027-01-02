import { DocumentShell } from "@/app/document-shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DocumentShell locale="pt-br">{children}</DocumentShell>;
}
