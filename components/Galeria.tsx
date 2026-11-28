"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand, FaPlay } from "react-icons/fa";

interface Props {
  imagenes: string[];
  titulo?: string;
  videoUrl?: string | null;
}

export default function Galeria({ imagenes, titulo = "Propiedad", videoUrl }: Props) {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [mostrarVideo, setMostrarVideo] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const prev = useCallback(() => {
    setIndex((i) => (i === 0 ? imagenes.length - 1 : i - 1));
  }, [imagenes.length]);

  const next = useCallback(() => {
    setIndex((i) => (i === imagenes.length - 1 ? 0 : i + 1));
  }, [imagenes.length]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX < 0) next();
      else prev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  }, [next, prev]);

  useEffect(() => {
    if (!fullscreen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [fullscreen, prev, next]);

  useEffect(() => {
    document.body.style.overflow = fullscreen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [fullscreen]);

  if (!imagenes || imagenes.length === 0) return null;

  const cols = Math.min(imagenes.length, 6);

  return (
    <>
      {/* GALERÍA PRINCIPAL */}
      <div className="grid gap-3">

        {/* IMAGEN PRINCIPAL o VIDEO */}
        <div
          className="relative w-full h-[320px] sm:h-[420px] rounded-2xl overflow-hidden bg-[#081629]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {mostrarVideo && videoUrl ? (
            <iframe
              src={videoUrl.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/")}
              className="absolute inset-0 w-full h-full z-10"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Video de la propiedad"
            />
          ) : (
            <>
              {/* Fondo blur decorativo */}
              <Image
                src={imagenes[index]}
                alt=""
                fill
                className="object-cover blur-xl scale-125 opacity-25 pointer-events-none"
                aria-hidden="true"
              />

              {/* Slider horizontal */}
              <div
                className="absolute inset-0 z-10 flex transition-transform duration-300 ease-out"
                style={{ width: `${imagenes.length * 100}%`, transform: `translateX(-${index * (100 / imagenes.length)}%)` }}
              >
                {imagenes.map((img, i) => (
                  <div key={i} className="relative h-full shrink-0" style={{ width: `${100 / imagenes.length}%` }}>
                    <Image
                      src={img}
                      alt={i === index ? `${titulo} — foto ${i + 1} de ${imagenes.length}` : ""}
                      fill
                      className="object-contain cursor-pointer"
                      onClick={() => setFullscreen(true)}
                      sizes="(max-width: 768px) 100vw, 800px"
                      priority={i === 0}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Botones superiores */}
          <div className="absolute top-3 right-3 z-20 flex gap-2">
            {videoUrl && (
              <button
                onClick={() => setMostrarVideo(!mostrarVideo)}
                className="bg-black/50 hover:bg-black/70 backdrop-blur-sm p-2 rounded-lg transition cursor-pointer"
                aria-label={mostrarVideo ? "Ver fotos" : "Ver video"}
              >
                {mostrarVideo ? <FaExpand size={14} className="text-white/80" /> : <FaPlay size={14} className="text-white/80" />}
              </button>
            )}
            {!mostrarVideo && (
              <button
                onClick={() => setFullscreen(true)}
                className="bg-black/50 hover:bg-black/70 backdrop-blur-sm p-2 rounded-lg transition cursor-pointer"
                aria-label="Ver imagen en pantalla completa"
              >
                <FaExpand size={14} className="text-white/80" />
              </button>
            )}
          </div>

          {/* Navegación */}
          {imagenes.length > 1 && !mostrarVideo && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 backdrop-blur-sm p-3 rounded-full transition min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer hover:scale-110"
                aria-label="Foto anterior"
              >
                <FaChevronLeft size={14} className="text-white" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 backdrop-blur-sm p-3 rounded-full transition min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer hover:scale-110"
                aria-label="Foto siguiente"
              >
                <FaChevronRight size={14} className="text-white" />
              </button>
            </>
          )}

          {/* Contador */}
          {!mostrarVideo && (
            <div className="absolute bottom-3 right-3 z-20 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white/80">
              {index + 1} / {imagenes.length}
            </div>
          )}
        </div>

        {/* THUMBNAILS */}
        {imagenes.length > 1 && (
          <div className={`grid gap-2`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {imagenes.slice(0, 6).map((img, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`relative h-16 sm:h-20 rounded-lg overflow-hidden transition-all duration-200 ${
                  index === i
                    ? "ring-2 ring-orange-500 opacity-100"
                    : "opacity-60 hover:opacity-90"
                }`}
                aria-label={`Ver foto ${i + 1}`}
                aria-pressed={index === i}
              >
                <Image
                  src={img}
                  alt={`Miniatura ${i + 1}`}
                  fill
                  sizes="100px"
                  className="object-cover"
                />
                {i === 5 && imagenes.length > 6 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-sm font-semibold">
                    +{imagenes.length - 6}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* FULLSCREEN */}
      {fullscreen && (
        <div
          className="fixed inset-0 bg-black z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Galería de imágenes"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Slider fullscreen */}
          <div
            className="absolute inset-0 flex transition-transform duration-300 ease-out"
            style={{ width: `${imagenes.length * 100}%`, transform: `translateX(-${index * (100 / imagenes.length)}%)` }}
          >
            {imagenes.map((img, i) => (
              <div key={i} className="relative h-full shrink-0" style={{ width: `${100 / imagenes.length}%` }}>
                <Image
                  src={img}
                  alt={i === index ? `${titulo} — foto ${i + 1}` : ""}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
            ))}
          </div>

          <button
            onClick={() => setFullscreen(false)}
            className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/80 p-3 rounded-full z-50 transition min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Cerrar galería"
          >
            <FaTimes size={16} />
          </button>

          {imagenes.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 p-4 rounded-full z-50 transition min-w-[52px] min-h-[52px] flex items-center justify-center cursor-pointer hover:scale-110"
                aria-label="Foto anterior"
              >
                <FaChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 p-4 rounded-full z-50 transition min-w-[52px] min-h-[52px] flex items-center justify-center cursor-pointer hover:scale-110"
                aria-label="Foto siguiente"
              >
                <FaChevronRight size={18} />
              </button>
            </>
          )}

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 px-4 py-1.5 rounded-full text-white/80 text-sm z-50">
            {index + 1} / {imagenes.length}
          </div>
        </div>
      )}
    </>
  );
}
