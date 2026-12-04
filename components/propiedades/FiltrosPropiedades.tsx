"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition, useRef } from "react";
import { OPERACIONES, TIPOS_PROPIEDAD } from "../../types/propiedad";

interface Props {
  localidades: string[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

export default function FiltrosPropiedades({ localidades, total, pagina, totalPaginas }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const operacion = searchParams.get("operacion") ?? "";
  const tipo = searchParams.get("tipo") ?? "";
  const localidad = searchParams.get("localidad") ?? "";
  const precioMin = searchParams.get("precioMin") ?? "";
  const precioMax = searchParams.get("precioMax") ?? "";
  const moneda = searchParams.get("moneda") ?? "";
  const dormitorios = searchParams.get("dormitorios") ?? "";
  const banos = searchParams.get("banos") ?? "";
  const superficieMin = searchParams.get("superficieMin") ?? "";
  const superficieMax = searchParams.get("superficieMax") ?? "";
  const orden = searchParams.get("orden") ?? "";
  const busqueda = searchParams.get("q") ?? "";

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });
      params.delete("pagina");
      startTransition(() => {
        router.push(`/propiedades?${params.toString()}`, { scroll: false });
      });
    },
    [router, searchParams]
  );

  const updateParamsKeepPage = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });
      startTransition(() => {
        router.push(`/propiedades?${params.toString()}`, { scroll: false });
      });
    },
    [router, searchParams]
  );

  const handleBusqueda = useCallback(
    (valor: string) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        updateParams({ q: valor });
      }, 300);
    },
    [updateParams]
  );

  const limpiar = () => {
    startTransition(() => {
      router.push("/propiedades", { scroll: false });
    });
  };

  const irAPagina = (p: number) => {
    updateParamsKeepPage({ pagina: p > 1 ? p.toString() : "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hayFiltros = operacion || tipo || localidad || precioMin || precioMax || moneda || dormitorios || banos || superficieMin || superficieMax || orden || busqueda;

  const selectClasses = "px-3 py-2.5 rounded-xl bg-[#102A4C] border border-white/20 text-white text-sm outline-none focus:border-orange-500 transition";

  return (
    <div className={`transition-opacity duration-200 ${isPending ? "opacity-60" : "opacity-100"}`}>

      {/* BÚSQUEDA */}
      <input
        type="search"
        placeholder="Buscar por título o ubicación..."
        defaultValue={busqueda}
        onChange={(e) => handleBusqueda(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-500 transition placeholder:text-white/40 text-sm"
        aria-label="Buscar propiedades"
      />

      {/* OPERACIÓN */}
      <div className="flex flex-wrap gap-2 mt-3">
        <button
          onClick={() => updateParams({ operacion: "" })}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
            !operacion ? "bg-orange-500 text-white" : "bg-white/10 hover:bg-white/20 text-white/80"
          }`}
        >
          Todos
        </button>
        {OPERACIONES.map((op) => (
          <button
            key={op}
            onClick={() => updateParams({ operacion: operacion === op ? "" : op })}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              operacion === op ? "bg-orange-500 text-white" : "bg-white/10 hover:bg-white/20 text-white/80"
            }`}
          >
            {op}
          </button>
        ))}
      </div>

      {/* FILTROS FILA 2 */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-3">

        {/* Tipo */}
        <select
          value={tipo}
          onChange={(e) => updateParams({ tipo: e.target.value })}
          className={`${selectClasses} min-w-[140px]`}
          aria-label="Tipo de propiedad"
        >
          <option value="">Tipo de propiedad</option>
          {TIPOS_PROPIEDAD.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        {/* Localidad */}
        {localidades.length > 0 && (
          <select
            value={localidad}
            onChange={(e) => updateParams({ localidad: e.target.value })}
            className={`${selectClasses} min-w-[160px]`}
            aria-label="Localidad"
          >
            <option value="">Todas las localidades</option>
            {localidades.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        )}

        {/* Dormitorios */}
        <select
          value={dormitorios}
          onChange={(e) => updateParams({ dormitorios: e.target.value })}
          className={`${selectClasses} min-w-[130px]`}
          aria-label="Dormitorios"
        >
          <option value="">Dormitorios</option>
          <option value="1">1 dormitorio</option>
          <option value="2">2 dormitorios</option>
          <option value="3">3 dormitorios</option>
          <option value="4">4+ dormitorios</option>
        </select>

        {/* Baños */}
        <select
          value={banos}
          onChange={(e) => updateParams({ banos: e.target.value })}
          className={`${selectClasses} min-w-[110px]`}
          aria-label="Baños"
        >
          <option value="">Baños</option>
          <option value="1">1 baño</option>
          <option value="2">2 baños</option>
          <option value="3">3+ baños</option>
        </select>

        {/* Orden */}
        <select
          value={orden}
          onChange={(e) => updateParams({ orden: e.target.value })}
          className={`${selectClasses} min-w-[150px]`}
          aria-label="Ordenar por"
        >
          <option value="">Más recientes</option>
          <option value="precio_asc">Menor precio</option>
          <option value="precio_desc">Mayor precio</option>
        </select>
      </div>

      {/* FILTROS FILA 3: PRECIO + SUPERFICIE */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-3">

        {/* Moneda */}
        <select
          value={moneda}
          onChange={(e) => updateParams({ moneda: e.target.value })}
          className={`${selectClasses} min-w-[100px]`}
          aria-label="Moneda"
        >
          <option value="">Moneda</option>
          <option value="USD">USD</option>
          <option value="ARS">ARS</option>
        </select>

        {/* Precio mín */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-xs">{moneda || "$"}</span>
          <input
            type="number"
            placeholder="Precio mín"
            value={precioMin}
            onChange={(e) => updateParams({ precioMin: e.target.value })}
            className="pl-10 pr-3 py-2.5 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-500 transition text-sm w-32 placeholder:text-white/30"
            aria-label="Precio mínimo"
            min={0}
          />
        </div>

        {/* Precio máx */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-xs">{moneda || "$"}</span>
          <input
            type="number"
            placeholder="Precio máx"
            value={precioMax}
            onChange={(e) => updateParams({ precioMax: e.target.value })}
            className="pl-10 pr-3 py-2.5 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-500 transition text-sm w-32 placeholder:text-white/30"
            aria-label="Precio máximo"
            min={0}
          />
        </div>

        <span className="text-white/30 text-xs self-center hidden sm:block">|</span>

        {/* Superficie mín */}
        <div className="relative">
          <input
            type="number"
            placeholder="m² mín"
            value={superficieMin}
            onChange={(e) => updateParams({ superficieMin: e.target.value })}
            className="px-3 py-2.5 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-500 transition text-sm w-28 placeholder:text-white/30"
            aria-label="Superficie mínima"
            min={0}
          />
        </div>

        {/* Superficie máx */}
        <div className="relative">
          <input
            type="number"
            placeholder="m² máx"
            value={superficieMax}
            onChange={(e) => updateParams({ superficieMax: e.target.value })}
            className="px-3 py-2.5 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-500 transition text-sm w-28 placeholder:text-white/30"
            aria-label="Superficie máxima"
            min={0}
          />
        </div>

        {/* Limpiar */}
        {hayFiltros && (
          <button
            onClick={limpiar}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm text-white/70 hover:text-white transition"
          >
            Limpiar filtros ×
          </button>
        )}
      </div>

      {/* CONTADOR + PAGINACIÓN */}
      <div className="flex items-center justify-between mt-3">
        <p className="text-white/40 text-xs">
          {isPending ? "Buscando..." : `${total} propiedad${total !== 1 ? "es" : ""} encontrada${total !== 1 ? "s" : ""}`}
        </p>

        {totalPaginas > 1 && (
          <div className="flex items-center gap-1">
            <button
              onClick={() => irAPagina(pagina - 1)}
              disabled={pagina <= 1}
              className="px-2.5 py-1.5 rounded-lg text-xs bg-white/10 hover:bg-white/20 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ←
            </button>
            {Array.from({ length: totalPaginas }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPaginas || Math.abs(p - pagina) <= 1)
              .reduce<(number | "...")[]>((acc, p, i, arr) => {
                if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("...");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "..." ? (
                  <span key={`dots-${i}`} className="text-white/30 text-xs px-1">...</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => irAPagina(p as number)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer ${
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
              className="px-2.5 py-1.5 rounded-lg text-xs bg-white/10 hover:bg-white/20 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
