"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaSearch, FaMapMarkerAlt, FaHome } from "react-icons/fa";

interface Props {
  localidades: string[];
  tipos: string[];
}

interface Sugerencia {
  tipo: "localidad" | "tipo";
  valor: string;
}

export default function HeroBuscador({ localidades, tipos }: Props) {
  const router = useRouter();
  const [operacion, setOperacion] = useState<"Venta" | "Alquiler">("Venta");
  const [busqueda, setBusqueda] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [seleccionado, setSeleccionado] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  const sugerencias: Sugerencia[] = busqueda.trim().length > 0
    ? [
        ...localidades
          .filter((l) => l.toLowerCase().includes(busqueda.toLowerCase()))
          .map((l) => ({ tipo: "localidad" as const, valor: l })),
        ...tipos
          .filter((t) => t.toLowerCase().includes(busqueda.toLowerCase()))
          .map((t) => ({ tipo: "tipo" as const, valor: t })),
      ]
    : [
        ...localidades.map((l) => ({ tipo: "localidad" as const, valor: l })),
        ...tipos.map((t) => ({ tipo: "tipo" as const, valor: t })),
      ];

  const buscar = (params?: { localidad?: string; tipo?: string; q?: string }) => {
    const sp = new URLSearchParams();
    sp.set("operacion", operacion);
    if (params?.localidad) sp.set("localidad", params.localidad);
    else if (params?.tipo) sp.set("tipo", params.tipo);
    else if (params?.q) sp.set("q", params.q);
    else if (busqueda.trim()) sp.set("q", busqueda.trim());
    router.push(`/propiedades?${sp.toString()}`);
  };

  const seleccionarSugerencia = (s: Sugerencia) => {
    setBusqueda(s.valor);
    setAbierto(false);
    if (s.tipo === "localidad") buscar({ localidad: s.valor });
    else buscar({ tipo: s.valor });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSeleccionado((i) => Math.min(i + 1, sugerencias.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSeleccionado((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (seleccionado >= 0 && seleccionado < sugerencias.length) {
        seleccionarSugerencia(sugerencias[seleccionado]);
      } else {
        buscar();
      }
    } else if (e.key === "Escape") {
      setAbierto(false);
    }
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setAbierto(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    setSeleccionado(-1);
  }, [busqueda]);

  return (
    <div ref={ref} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 max-w-2xl mx-auto">
      <div className="flex gap-1 mb-2">
        {(["Venta", "Alquiler"] as const).map((op) => (
          <button
            key={op}
            onClick={() => setOperacion(op)}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
              operacion === op
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                : "text-white/60 hover:text-white hover:bg-white/10"
            }`}
          >
            {op === "Venta" ? "Comprar" : "Alquilar"}
          </button>
        ))}
      </div>
      <div className="relative flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Buscar por zona, tipo o nombre..."
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setAbierto(true);
            }}
            onFocus={() => setAbierto(true)}
            onKeyDown={handleKeyDown}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/40 outline-none focus:border-orange-500/50 transition text-sm"
          />

          {abierto && sugerencias.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#102A4C] border border-white/15 rounded-xl shadow-2xl shadow-black/50 max-h-64 overflow-y-auto z-50">
              {sugerencias.map((s, i) => (
                <button
                  key={`${s.tipo}-${s.valor}`}
                  onClick={() => seleccionarSugerencia(s)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition cursor-pointer ${
                    i === seleccionado
                      ? "bg-orange-500/20 text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  } ${i === 0 ? "rounded-t-xl" : ""} ${i === sugerencias.length - 1 ? "rounded-b-xl" : ""}`}
                >
                  {s.tipo === "localidad" ? (
                    <FaMapMarkerAlt size={12} className="text-orange-400 shrink-0" />
                  ) : (
                    <FaHome size={12} className="text-blue-400 shrink-0" />
                  )}
                  <div>
                    <span className="font-medium">{s.valor}</span>
                    <span className="text-white/40 text-xs ml-2">
                      {s.tipo === "localidad" ? "Zona" : "Tipo"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={() => buscar()}
          className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 text-sm cursor-pointer hover:shadow-lg hover:shadow-orange-500/30"
        >
          <FaSearch size={14} />
          <span className="hidden sm:inline">Buscar</span>
        </button>
      </div>
    </div>
  );
}
