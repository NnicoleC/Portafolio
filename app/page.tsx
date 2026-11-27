"use client";

import React, { useState } from "react";
import ContactSection from "../components/ContactSection";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[rgba(255,250,246,0.88)] border-b border-[var(--borde)]">
        <div className="container mx-auto px-6 max-w-5xl h-16 flex items-center justify-between">
          <a href="#inicio" className="font-extrabold text-lg text-[var(--vino)]">
            Keisy<span className="text-[var(--rosa-empolvado)]">.</span>Cruz
          </a>

          <nav className="hidden lg:flex gap-5 text-sm font-medium text-[var(--gris)]" aria-label="Principal">
            <a href="#sobre-mi" className="hover:text-[var(--vino)] transition-colors">Sobre mí</a>
            <a href="#intereses" className="hover:text-[var(--vino)] transition-colors">Intereses</a>
            <a href="#experiencia" className="hover:text-[var(--vino)] transition-colors">Experiencia</a>
            <a href="#logros" className="hover:text-[var(--vino)] transition-colors">Logros</a>
            <a href="#proyectos" className="hover:text-[var(--vino)] transition-colors">Proyectos</a>
            <a href="#habilidades" className="hover:text-[var(--vino)] transition-colors">Habilidades</a>
            <a href="#educacion" className="hover:text-[var(--vino)] transition-colors">Educación</a>
            <a href="#contacto" className="hover:text-[var(--vino)] transition-colors">Contacto</a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            className="lg:hidden w-10 h-10 rounded-xl border border-[var(--borde)] bg-[var(--blanco)] text-[var(--texto)] text-lg cursor-pointer flex items-center justify-center"
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden flex flex-col px-6 py-4 bg-[var(--blanco)] border-b border-[var(--borde)] gap-3 font-medium text-[var(--gris)]">
            <a href="#sobre-mi" onClick={() => setMenuOpen(false)} className="hover:text-[var(--vino)]">Sobre mí</a>
            <a href="#intereses" onClick={() => setMenuOpen(false)} className="hover:text-[var(--vino)]">Intereses</a>
            <a href="#experiencia" onClick={() => setMenuOpen(false)} className="hover:text-[var(--vino)]">Experiencia</a>
            <a href="#logros" onClick={() => setMenuOpen(false)} className="hover:text-[var(--vino)]">Logros</a>
            <a href="#proyectos" onClick={() => setMenuOpen(false)} className="hover:text-[var(--vino)]">Proyectos</a>
            <a href="#habilidades" onClick={() => setMenuOpen(false)} className="hover:text-[var(--vino)]">Habilidades</a>
            <a href="#educacion" onClick={() => setMenuOpen(false)} className="hover:text-[var(--vino)]">Educación</a>
            <a href="#contacto" onClick={() => setMenuOpen(false)} className="hover:text-[var(--vino)]">Contacto</a>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* HERO */}
        <section id="inicio" className="py-20 md:py-24 relative overflow-hidden bg-gradient-to-b from-[var(--rosa-palo)] to-[var(--blanco)]">
          <div
            className="pointer-events-none absolute w-[380px] h-[380px] rounded-full bg-[var(--rosa-empolvado)] opacity-35 blur-[60px] -top-[120px] -right-[80px]"
            aria-hidden="true"
          />
          <div className="container mx-auto px-6 max-w-5xl grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-12 items-center relative z-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-2">Hola, soy</p>
              <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--vino)] leading-tight mb-3">
                Keisy Nicole Cruz Antillón
              </h1>
              <p className="text-lg font-semibold text-[var(--gris)] mb-4">
                Ingeniería Industrial · Tecnología · Emprendimiento
              </p>
              <p className="italic text-[var(--texto)] border-l-4 border-[var(--rosa-empolvado)] pl-4 max-w-lg mb-5">
                «Cada experiencia es una oportunidad para aprender, cada reto una razón para superarme y cada meta un motivo para seguir adelante».
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["⚙️ Ingeniería Industrial", "🤖 Inteligencia artificial", "🏆 CIMAT 2026 · 1.er lugar", "📍 El Salvador"].map((chip) => (
                  <span key={chip} className="px-3.5 py-1.5 rounded-full text-sm bg-[var(--blanco)] border border-[var(--borde)]">
                    {chip}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#proyectos"
                  className="px-6 py-3 rounded-full bg-[var(--vino)] text-white font-semibold shadow-md hover:bg-[var(--vino-oscuro)] hover:-translate-y-0.5 transition-all"
                >
                  Ver proyectos
                </a>
                <a
                  href="#contacto"
                  className="px-6 py-3 rounded-full border-2 border-[var(--vino)] text-[var(--vino)] font-semibold hover:bg-[var(--rosa-palo)] hover:-translate-y-0.5 transition-all"
                >
                  Contáctame
                </a>
              </div>
            </div>

            <div className="flex justify-center order-first md:order-last">
              <div className="w-52 md:w-72 aspect-[4/5] rounded-[999px_999px_28px_28px] border-4 border-[var(--rosa-empolvado)] bg-[var(--blanco)] flex items-center justify-center shadow-[14px_14px_0_var(--rosa-palo),var(--shadow)] overflow-hidden text-[var(--gris)] font-medium">
                <img src="/foto.png" alt="Keisy Cruz" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section id="sobre-mi" className="py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-1">Sobre mí</p>
              <h2 className="text-3xl font-bold text-[var(--vino)]">¿Quién soy?</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--vino)] to-[var(--rosa-empolvado)] mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 items-start">
              <div className="space-y-4 text-[var(--texto)] leading-relaxed">
                <p>
                  Soy estudiante de Bachillerato General del Colegio Villanueva y formo parte del programa
                  ¡Supérate! de Fundación Frech, donde he fortalecido mis conocimientos en inglés, informática
                  y desarrollo personal.
                </p>
                <p>
                  Me considero una persona responsable, creativa, perseverante y comprometida con lo que hago.
                  Me gusta aprender cosas nuevas, resolver problemas y participar en actividades que me permitan
                  desarrollar mis capacidades. Disfruto combinar la creatividad con el razonamiento lógico y asumir
                  retos que contribuyan a mi crecimiento personal y profesional.
                </p>
                <p>
                  Actualmente me encuentro en proceso de admisión universitaria y tengo interés en continuar mi
                  formación en el área de Ingeniería Industrial.
                </p>
              </div>

              <ul className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] shadow-[var(--shadow)] space-y-3">
                <li className="flex justify-between gap-4 border-b border-[var(--borde)] pb-2.5">
                  <strong>Ubicación</strong><span className="text-[var(--gris)] text-right">El Salvador</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-[var(--borde)] pb-2.5">
                  <strong>Área de interés</strong><span className="text-[var(--gris)] text-right">Ingeniería Industrial</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-[var(--borde)] pb-2.5">
                  <strong>Formación</strong><span className="text-[var(--gris)] text-right">Bachillerato General · ¡Supérate!</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-[var(--borde)] pb-2.5">
                  <strong>Idiomas</strong><span className="text-[var(--gris)] text-right">Español (nativo) · Inglés A2</span>
                </li>
                <li className="flex justify-between gap-4">
                  <strong>Universidad</strong><span className="text-[var(--gris)] text-right">En admisión · UDB</span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
              <article className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <h3 className="text-lg font-bold text-[var(--vino)] mb-2">🎯 Mis objetivos</h3>
                <p className="text-[var(--gris)] text-sm leading-relaxed m-0">
                  Continuar mi formación académica en el área de Ingeniería Industrial, adquirir experiencia profesional y fortalecer mis conocimientos en tecnología, idiomas y gestión de procesos.
                </p>
              </article>
              <article className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <h3 className="text-lg font-bold text-[var(--vino)] mb-2">🌱 Mi aspiración</h3>
                <p className="text-[var(--gris)] text-sm leading-relaxed m-0">
                  Desarrollar soluciones creativas y eficientes, participar en proyectos que generen resultados positivos y construir una trayectoria profesional que me abra nuevas oportunidades y metas personales.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* INTERESES Y FORTALEZAS */}
        <section id="intereses" className="py-20 bg-[var(--beige)]">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-1">Intereses y fortalezas</p>
              <h2 className="text-3xl font-bold text-[var(--vino)]">Lo que me mueve</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--vino)] to-[var(--rosa-empolvado)] mt-2" />
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none">
              {[
                "Ingeniería Industrial y optimización de procesos",
                "Mejora continua e innovación",
                "Tecnología y herramientas digitales",
                "Matemáticas y resolución de problemas",
                "Emprendimiento y desarrollo de negocios",
                "Atención al cliente y experiencia del consumidor",
                "Aprendizaje de idiomas",
                "Desarrollo personal y profesional",
              ].map((item) => (
                <li key={item} className="p-4 rounded-2xl bg-[var(--blanco)] border border-[var(--borde)] text-sm">
                  <span className="text-[var(--rosa-empolvado)] mr-1.5">✿</span>
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-bold text-[var(--vino)] mt-12 mb-5">Mis fortalezas</h3>
            <div className="flex flex-wrap gap-2.5">
              {[
                "Responsabilidad",
                "Creatividad",
                "Perseverancia",
                "Organización",
                "Compromiso",
                "Trabajo en equipo",
                "Adaptabilidad",
                "Resolución de problemas",
                "Disposición para aprender",
                "Atención al detalle",
              ].map((st, idx) => (
                <span
                  key={st}
                  className={`px-4 py-2 rounded-full font-semibold text-sm ${
                    idx % 2 === 0
                      ? "bg-[var(--vino)] text-white"
                      : "bg-[var(--rosa-empolvado)] text-[var(--vino-oscuro)]"
                  }`}
                >
                  {st}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCIA */}
        <section id="experiencia" className="py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-1">Experiencia</p>
              <h2 className="text-3xl font-bold text-[var(--vino)]">Laboral, académica y tecnológica</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--vino)] to-[var(--rosa-empolvado)] mt-2" />
            </div>

            <div className="space-y-5">
              <article className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-4 p-6 rounded-2xl border border-[var(--vino)] bg-gradient-to-br from-[var(--blanco)] to-[var(--rosa-palo)] shadow-[var(--shadow)]">
                <div className="font-extrabold text-[var(--vino)]">2019 – Actualidad</div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--vino)] text-white mb-2">
                    Atención al cliente
                  </span>
                  <h3 className="text-xl font-bold text-[var(--vino)]">Tienda Nicole</h3>
                  <p className="text-[var(--gris)] font-medium mb-3">Negocio familiar</p>
                  <ul className="space-y-1.5">
                    {[
                      "Atención y orientación a clientes.",
                      "Despacho de productos.",
                      "Manejo de dinero y cobros.",
                      "Apoyo en las actividades y operaciones diarias del negocio.",
                      "Desarrollo de habilidades de comunicación, responsabilidad y servicio al cliente.",
                    ].map((li) => (
                      <li key={li} className="flex items-start gap-2.5">
                        <span className="text-[var(--rosa-empolvado)]">✿</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-4 p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <div className="font-extrabold text-[var(--vino)]">2024 – 2026</div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--rosa-empolvado)] text-[var(--vino-oscuro)] mb-2">
                    Formación tecnológica
                  </span>
                  <h3 className="text-xl font-bold text-[var(--vino)]">Programa ¡Supérate!</h3>
                  <p className="text-[var(--gris)] font-medium mb-3">Fundación Frech</p>
                  <ul className="space-y-1.5">
                    {[
                      "Formación en inglés.",
                      "Capacitación en informática y herramientas digitales.",
                      "Aprendizaje de Excel básico y avanzado.",
                      "Participación en actividades y proyectos tecnológicos.",
                      "Desarrollo de habilidades personales, profesionales y de emprendimiento.",
                    ].map((li) => (
                      <li key={li} className="flex items-start gap-2.5">
                        <span className="text-[var(--rosa-empolvado)]">✿</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-4 p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <div className="font-extrabold text-[var(--vino)]">Académico</div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--rosa-empolvado)] text-[var(--vino-oscuro)] mb-2">
                    Proyectos y participación
                  </span>
                  <h3 className="text-xl font-bold text-[var(--vino)] mb-3">Proyectos y participación académica</h3>
                  <ul className="space-y-1.5">
                    {[
                      "Proyectos de programación, inteligencia artificial y resolución de problemas.",
                      "Actividades colaborativas utilizando herramientas digitales.",
                      "Proyectos de innovación y creatividad.",
                      "Aplicación de conocimientos matemáticos y tecnológicos en retos académicos.",
                    ].map((li) => (
                      <li key={li} className="flex items-start gap-2.5">
                        <span className="text-[var(--rosa-empolvado)]">✿</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* LOGROS */}
        <section id="logros" className="py-20 bg-[var(--rosa-palo)]">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-1">Logros académicos</p>
              <h2 className="text-3xl font-bold text-[var(--vino)]">Reconocimientos</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--vino)] to-[var(--rosa-empolvado)] mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] flex gap-4 items-start">
                <div className="w-13 h-13 rounded-2xl bg-[var(--rosa-palo)] flex items-center justify-center text-2xl flex-shrink-0">
                  🏆
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--vino)] text-white mb-2">2026</span>
                  <h3 className="text-lg font-bold text-[var(--vino)]">CIMAT 2026 · Primer lugar</h3>
                  <p className="text-[var(--gris)] text-sm mt-1 m-0">
                    Integrante de un equipo de seis participantes. Obtención del primer lugar en la competencia matemática junto al equipo XYLA.
                  </p>
                </div>
              </article>

              <article className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] flex gap-4 items-start">
                <div className="w-13 h-13 rounded-2xl bg-[var(--rosa-palo)] flex items-center justify-center text-2xl flex-shrink-0">
                  💡
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--rosa-empolvado)] text-[var(--vino-oscuro)] mb-2">2024</span>
                  <h3 className="text-lg font-bold text-[var(--vino)]">Empower Youth</h3>
                  <p className="text-[var(--gris)] text-sm mt-1 m-0">
                    Participación en formación relacionada con emprendimiento. Desarrollo de conocimientos sobre ideas de negocio y creación de proyectos.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* PROYECTOS */}
        <section id="proyectos" className="py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-1">Proyectos académicos destacados</p>
              <h2 className="text-3xl font-bold text-[var(--vino)]">Cosas que he construido</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--vino)] to-[var(--rosa-empolvado)] mt-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  num: "01",
                  title: "Planeta en Alerta",
                  desc: "Proyecto creativo de concientización ambiental, desarrollado mediante recursos visuales y audiovisuales.",
                },
                {
                  num: "02",
                  title: "Electro Grúa",
                  desc: "Proyecto académico de diseño y desarrollo de una grúa con componentes eléctricos.",
                },
                {
                  num: "03",
                  title: "Regresión lineal",
                  desc: "Actividad práctica de introducción al aprendizaje automático mediante el uso de modelos de regresión.",
                },
                {
                  num: "04",
                  title: "Laberinto con árboles de decisión",
                  desc: "Aplicación de árboles de decisión para resolver un problema de recorrido.",
                },
                {
                  num: "05",
                  title: "AI Challenge: K-Means y KNN",
                  desc: "Reto académico para explorar algoritmos de agrupamiento y clasificación.",
                },
                {
                  num: "06",
                  title: "Hotspots Comerciales",
                  desc: "Análisis para identificar zonas de interés comercial mediante herramientas tecnológicas.",
                },
              ].map((p) => (
                <article
                  key={p.num}
                  className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] hover:-translate-y-1 hover:shadow-[var(--shadow)] hover:border-[var(--rosa-empolvado)] transition-all"
                >
                  <span className="text-xs font-extrabold text-[var(--rosa-empolvado)] tracking-[0.1em]">{p.num}</span>
                  <h3 className="text-lg font-bold text-[var(--vino)] mt-1 mb-2">{p.title}</h3>
                  <p className="text-[var(--gris)] text-sm m-0">{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HABILIDADES */}
        <section id="habilidades" className="py-20 bg-[var(--beige)]">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-1">Habilidades</p>
              <h2 className="text-3xl font-bold text-[var(--vino)]">Con qué trabajo</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--vino)] to-[var(--rosa-empolvado)] mt-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <h3 className="font-bold text-[var(--vino)] mb-3">🌍 Idiomas</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--rosa-palo)] text-[var(--vino-oscuro)]">Español: nativo</span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--rosa-palo)] text-[var(--vino-oscuro)]">Inglés: A2</span>
                </div>
                <p className="text-[var(--gris)] text-xs mt-3 mb-0">Inglés en formación continua.</p>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <h3 className="font-bold text-[var(--vino)] mb-3">💻 Herramientas digitales</h3>
                <div className="flex flex-wrap gap-2">
                  {["Word", "Excel básico y avanzado", "PowerPoint", "HTML", "CSS", "Python (introductorio)", "Presentaciones y diseño"].map((t) => (
                    <span key={t} className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--rosa-palo)] text-[var(--vino-oscuro)]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <h3 className="font-bold text-[var(--vino)] mb-3">🤖 IA y aprendizaje automático</h3>
                <div className="flex flex-wrap gap-2">
                  {["Regresión lineal", "K-Means", "KNN", "Árboles de decisión"].map((t) => (
                    <span key={t} className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--rosa-palo)] text-[var(--vino-oscuro)]">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-[var(--gris)] text-xs mt-3 mb-0">Análisis y resolución de problemas mediante herramientas de IA.</p>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <h3 className="font-bold text-[var(--vino)] mb-3">🧩 Desarrollo web</h3>
                <div className="flex flex-wrap gap-2">
                  {["React", "Next.js", "TypeScript", "Tailwind CSS", "Git y GitHub"].map((t) => (
                    <span key={t} className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--rosa-palo)] text-[var(--vino-oscuro)]">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-[var(--gris)] text-xs mt-3 mb-0">Parte de mi aprendizaje y de mis proyectos académicos.</p>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)] sm:col-span-2">
                <h3 className="font-bold text-[var(--vino)] mb-3">🌸 Habilidades personales</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Comunicación",
                    "Trabajo en equipo",
                    "Responsabilidad",
                    "Organización",
                    "Creatividad",
                    "Adaptabilidad",
                    "Perseverancia",
                    "Pensamiento lógico",
                    "Resolución de problemas",
                    "Aprendizaje continuo",
                  ].map((t) => (
                    <span key={t} className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--rosa-palo)] text-[var(--vino-oscuro)]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCACIÓN */}
        <section id="educacion" className="py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gris)] mb-1">Educación</p>
              <h2 className="text-3xl font-bold text-[var(--vino)]">Mi formación</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--vino)] to-[var(--rosa-empolvado)] mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <article className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--vino)] text-white mb-3">2022 – 2026</span>
                <h3 className="text-lg font-bold text-[var(--vino)]">Bachillerato General</h3>
                <p className="text-[var(--gris)] font-medium text-sm mt-1">Colegio Villanueva</p>
                <p className="text-[var(--gris)] text-sm mt-2 m-0">Último año de educación media.</p>
              </article>

              <article className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--rosa-empolvado)] text-[var(--vino-oscuro)] mb-3">2024 – 2026</span>
                <h3 className="text-lg font-bold text-[var(--vino)]">Programa ¡Supérate!</h3>
                <p className="text-[var(--gris)] font-medium text-sm mt-1">Fundación Frech · Formación complementaria</p>
                <p className="text-[var(--gris)] text-sm mt-2 m-0">Inglés, informática y tecnología, desarrollo personal y valores, y emprendimiento.</p>
              </article>

              <article className="p-6 rounded-2xl border border-[var(--borde)] bg-[var(--blanco)]">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--rosa-empolvado)] text-[var(--vino-oscuro)] mb-3">En proceso</span>
                <h3 className="text-lg font-bold text-[var(--vino)]">Admisión universitaria</h3>
                <p className="text-[var(--gris)] font-medium text-sm mt-1">Universidad Don Bosco (UDB)</p>
                <p className="text-[var(--gris)] text-sm mt-2 m-0">Interés académico: Ingeniería Industrial.</p>
              </article>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <footer className="bg-[var(--vino)] text-[var(--rosa-palo)] py-6 text-sm">
        <div className="container mx-auto px-6 max-w-5xl flex justify-between items-center flex-wrap gap-4">
          <p className="m-0">© 2026 Keisy Nicole Cruz Antillón. Hecho con 🌸 en El Salvador.</p>
          <a href="#inicio" className="text-white hover:underline">Volver arriba ↑</a>
        </div>
      </footer>
    </div>
  );
}