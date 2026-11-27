"use client";

import React, { useState } from "react";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setStatusMessage("Enviando mensaje...");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      access_key: "a124549b-ffbb-44d8-9c6a-cf10a8185888",
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      subject: "Nuevo mensaje desde el Portafolio de Keisy",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setStatusMessage("¡Mensaje enviado con éxito! Gracias por contactar.");
        form.reset();
      } else {
        setStatus("error");
        setStatusMessage(data.message || "Hubo un error al enviar el mensaje.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Error de conexión. Inténtalo de nuevo.");
    }
  };

  return (
    <section id="contacto" className="py-20 bg-[var(--rosa-palo)]">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-1">Contacto</p>
          <h2 className="text-3xl font-bold text-[var(--vino)]">Hablemos</h2>
          <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--vino)] to-[var(--rosa-empolvado)] mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-8 items-start">
          <ul className="space-y-3">
            <li className="p-4 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] flex flex-col">
              <strong className="text-xs uppercase text-[var(--gris)] tracking-wider mb-1">Correo</strong>
              <a href="mailto:keisy.antillon@gmail.com" className="text-[var(--vino)] font-semibold hover:underline break-all">
                keisy.antillon@gmail.com
              </a>
            </li>
            <li className="p-4 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] flex flex-col">
              <strong className="text-xs uppercase text-[var(--gris)] tracking-wider mb-1">Ubicación</strong>
              <span className="font-semibold text-[var(--texto)]">El Salvador</span>
            </li>
            <li className="p-4 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] flex flex-col">
              <strong className="text-xs uppercase text-[var(--gris)] tracking-wider mb-1">Área de interés</strong>
              <span className="font-semibold text-[var(--texto)]">Ingeniería Industrial</span>
            </li>
          </ul>

          <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] shadow-[var(--shadow)] space-y-4">
            <label className="block font-semibold text-sm text-[var(--vino-oscuro)]">
              Nombre
              <input
                type="text"
                name="name"
                required
                className="w-full mt-1.5 p-3 rounded-xl border border-[var(--borde)] bg-[var(--blanco)] text-[var(--texto)] font-normal focus:outline-none focus:ring-2 focus:ring-[var(--rosa-empolvado)]"
              />
            </label>
            <label className="block font-semibold text-sm text-[var(--vino-oscuro)]">
              Correo
              <input
                type="email"
                name="email"
                required
                className="w-full mt-1.5 p-3 rounded-xl border border-[var(--borde)] bg-[var(--blanco)] text-[var(--texto)] font-normal focus:outline-none focus:ring-2 focus:ring-[var(--rosa-empolvado)]"
              />
            </label>
            <label className="block font-semibold text-sm text-[var(--vino-oscuro)]">
              Mensaje
              <textarea
                name="message"
                rows={5}
                required
                className="w-full mt-1.5 p-3 rounded-xl border border-[var(--borde)] bg-[var(--blanco)] text-[var(--texto)] font-normal focus:outline-none focus:ring-2 focus:ring-[var(--rosa-empolvado)] resize-none"
              />
            </label>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-3.5 px-6 rounded-full bg-[var(--vino)] hover:bg-[var(--vino-oscuro)] text-white font-semibold shadow-md transition-all hover:-translate-y-0.5 cursor-pointer disabled:opacity-50"
            >
              {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
            </button>
            {statusMessage && (
              <p className={`text-sm font-medium mt-2 ${status === "success" ? "text-emerald-600" : "text-[var(--vino)]"}`}>
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}