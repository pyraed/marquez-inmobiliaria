"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

interface Props {
  pagina: number;
  totalPaginas: number;
}

export default function PaginacionInferior({ pagina, totalPaginas }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const irAPagina = (p: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (p > 1) {
      params.set("pagina", p.toString());
    } else {
      params.delete("pagina");
    }
    startTransition(() => {
      router.push(`/propiedades?${params.toString()}`);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1)
    .filter((p) => p === 1 || p === totalPaginas || Math.abs(p - pagina) <= 1)
    .reduce<(number | "...")[]>((acc, p, i, arr) => {
      if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("...");
      acc.push(p);
      return acc;
    }, []);

  return (
    <div className={`flex items-center justify-center gap-2 mt-10 ${isPending ? "opacity-60" : ""}`}>
      <button
        onClick={() => irAPagina(pagina - 1)}
        disabled={pagina <= 1}
        className="px-4 py-2 rounded-xl text-sm bg-white/10 hover:bg-white/20 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
      >
        ← Anterior
      </button>

      {paginas.map((p, i) =>
        p === "..." ? (
          <span key={`dots-${i}`} className="text-white/30 px-1">...</span>
        ) : (
          <button
            key={p}
            onClick={() => irAPagina(p as number)}
            className={`px-3 py-2 rounded-xl text-sm transition cursor-pointer ${
              pagina === p ? "bg-orange-500 text-white" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => irAPagina(pagina + 1)}
        disabled={pagina >= totalPaginas}
        className="px-4 py-2 rounded-xl text-sm bg-white/10 hover:bg-white/20 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Siguiente →
      </button>
    </div>
  );
}
