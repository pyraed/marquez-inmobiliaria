"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER, NOMBRE_AGENTE } from "../lib/config";

interface Props {
  titulo: string;
  ubicacion: string;
  precioDisplay: string;
  url: string;
}

export default function PropiedadContactForm({ titulo, ubicacion, precioDisplay, url }: Props) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [mensaje, setMensaje] = useState(
    `Me interesa la propiedad "${titulo}" en ${ubicacion}${precioDisplay ? ` (${precioDisplay})` : ""}. Por favor contácteme.`
  );
  const [enviado, setEnviado] = useState(false);
  const [intentoEnviar, setIntentoEnviar] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIntentoEnviar(true);
    if (!nombre.trim() || !telefono.trim()) return;
    const texto = encodeURIComponent(
      `Hola ${NOMBRE_AGENTE}, mi nombre es ${nombre.trim()}. Mi teléfono es ${telefono.trim()}. ${mensaje.trim()}\n\n${url}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`, "_blank");
    setEnviado(true);
    setTimeout(() => setEnviado(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="nombre-prop" className="block text-sm text-white/60 mb-1.5">
            Tu nombre *
          </label>
          <input
            id="nombre-prop"
            type="text"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className={`w-full px-4 py-3 rounded-lg bg-white/10 border outline-none focus:border-orange-500 transition placeholder:text-white/30 text-sm ${
              intentoEnviar && !nombre.trim() ? "border-red-500" : "border-white/20"
            }`}
          />
          {intentoEnviar && !nombre.trim() && (
            <p className="text-red-400 text-xs mt-1">Completá tu nombre</p>
          )}
        </div>
        <div>
          <label htmlFor="telefono-prop" className="block text-sm text-white/60 mb-1.5">
            Tu teléfono *
          </label>
          <input
            id="telefono-prop"
            type="tel"
            placeholder="Tu teléfono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            required
            className={`w-full px-4 py-3 rounded-lg bg-white/10 border outline-none focus:border-orange-500 transition placeholder:text-white/30 text-sm ${
              intentoEnviar && !telefono.trim() ? "border-red-500" : "border-white/20"
            }`}
          />
          {intentoEnviar && !telefono.trim() && (
            <p className="text-red-400 text-xs mt-1">Completá tu teléfono</p>
          )}
        </div>
      </div>
      <div>
        <label htmlFor="mensaje-prop" className="block text-sm text-white/60 mb-1.5">
          Mensaje
        </label>
        <textarea
          id="mensaje-prop"
          rows={3}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 outline-none focus:border-orange-500 transition resize-none text-sm"
        />
      </div>
      <button
        type="submit"
        className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 cursor-pointer ${
          enviado
            ? "bg-green-500 text-white"
            : "bg-orange-500 hover:bg-orange-600 text-white"
        }`}
      >
        <FaWhatsapp size={18} />
        {enviado ? "¡Consulta enviada!" : "Enviar por WhatsApp"}
      </button>
    </form>
  );
}
