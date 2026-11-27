"use client";

import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useFavoritos } from "../../lib/useFavoritos";

interface Props {
  propiedadId: number;
  className?: string;
}

export default function BotonFavorito({ propiedadId, className = "" }: Props) {
  const { toggleFavorito, esFavorito } = useFavoritos();
  const activo = esFavorito(propiedadId);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorito(propiedadId);
      }}
      className={`p-2 rounded-full transition-all duration-200 ${
        activo
          ? "bg-red-500/90 text-white"
          : "bg-black/50 backdrop-blur-sm text-white/70 hover:text-white hover:bg-black/70"
      } ${className}`}
      aria-label={activo ? "Quitar de favoritos" : "Agregar a favoritos"}
    >
      {activo ? <FaHeart size={14} /> : <FaRegHeart size={14} />}
    </button>
  );
}
