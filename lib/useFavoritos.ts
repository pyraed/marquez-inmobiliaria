"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "marquez-favoritos";

function leerFavoritos(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useFavoritos() {
  const [favoritos, setFavoritos] = useState<number[]>([]);

  useEffect(() => {
    setFavoritos(leerFavoritos());
  }, []);

  const toggleFavorito = useCallback((id: number) => {
    setFavoritos((prev) => {
      const nuevo = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevo));
      return nuevo;
    });
  }, []);

  const esFavorito = useCallback((id: number) => favoritos.includes(id), [favoritos]);

  return { favoritos, toggleFavorito, esFavorito };
}
