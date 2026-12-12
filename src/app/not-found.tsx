import Link from "next/link";
export default function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-7 py-28">
      <p className="text-[#c39aff]">404</p>
      <h1 className="my-6 text-4xl font-bold">Página não encontrada</h1>
      <Link className="underline underline-offset-4" href="/">
        Voltar ao início
      </Link>
    </main>
  );
}
