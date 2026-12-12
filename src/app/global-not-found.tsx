import { DocumentShell } from "@/app/document-shell";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function NotFound() {
  return (
    <DocumentShell locale="pt-br">
      <title>404 · ceagah.dev</title>
      <main className="mx-auto max-w-4xl px-7 py-28">
        <p className="text-primary">404</p>
        <h1 className="my-6 text-4xl font-bold">Página não encontrada</h1>
        <Button variant="outline" asChild>
          <Link href="/pt-br/">Voltar ao início</Link>
        </Button>
      </main>
    </DocumentShell>
  );
}
