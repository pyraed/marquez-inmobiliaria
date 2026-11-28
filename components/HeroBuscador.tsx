"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaSearch } from "react-icons/fa";

export default function HeroBuscador() {
  const router = useRouter();
  const [operacion, setOperacion] = useState<"Venta" | "Alquiler">("Venta");
  const [busqueda, setBusqueda] = useState("");

  const buscar = () => {
    const params = new URLSearchParams();
    params.set("operacion", operacion);
    if (busqueda.trim()) params.set("q", busqueda.trim());
    router.push(`/propiedades?${params.toString()}`);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 max-w-2xl mx-auto">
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
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Buscar por zona, tipo o nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && buscar()}
          className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/40 outline-none focus:border-orange-500/50 transition text-sm"
        />
        <button
          onClick={buscar}
          className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 text-sm cursor-pointer hover:shadow-lg hover:shadow-orange-500/30"
        >
          <FaSearch size={14} />
          <span className="hidden sm:inline">Buscar</span>
        </button>
      </div>
    </div>
  );
}
