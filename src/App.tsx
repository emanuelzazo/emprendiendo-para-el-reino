import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { Variants } from "motion/react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Compass,
  Globe,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  Network,
  Plus,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

import SandTransitionImage from "./SandTransitionImage";
import { FeatureSteps } from "./components/ui/feature-section";
import {
  camino,
  cierre,
  donaciones,
  estrategias,
  footer,
  hero,
  impacto,
  navLinks,
  programas,
  proposito,
  realidadCuba,
  site,
  sobreNosotros,
  unete,
  valores,
} from "./content";

/* -------------------------------------------------------------------------- */
/*                                  ICONOS                                    */
/* -------------------------------------------------------------------------- */

const iconMap = {
  CalendarDays,
  Compass,
  Globe,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Network,
  TrendingUp,
  Users,
  Wallet,
};

/* El nombre completo hace de logotipo: cada línea sube desde abajo al cargar. */
const wordmark = ["EMPRENDIENDO", "PARA EL REINO"];

/* -------------------------------------------------------------------------- */
/*                             VARIANTES DE ANIMACIÓN                         */
/* -------------------------------------------------------------------------- */

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const letterBlock: Variants = {
  initial: { y: 120, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 1.2, ease: EASE_OUT_EXPO },
  },
};

const logoWrap: Variants = {
  initial: { scale: 1.03 },
  animate: {
    scale: 1,
    transition: {
      duration: 1.2,
      ease: EASE_OUT_EXPO,
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const inView = { once: true, margin: "-100px" } as const;

/* -------------------------------------------------------------------------- */
/*                             PIEZAS REUTILIZABLES                           */
/* -------------------------------------------------------------------------- */

/** Marca de Emprendiendo para el Reino. */
function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 274.25 291.31"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M98.55,110.72c-1.63-.07-3-.18-4.29-.18-11.8,0-23.6-.23-35.39.06-15.47.38-25.55-8.44-30.43-20.78-9.5-24-18.5-48.23-27.68-72.37A10.13,10.13,0,0,1,4.06,5.38c3.7-2.72,8.59-2.53,12.73.69,5.83,4.52,11.58,9.15,17.37,13.72Q46,29.18,58,38.54c4.52,3.55,9.22,3.11,13-1.28Q85.08,20.88,99.16,4.46c5-5.86,12.25-6,17.33-.14,9.23,10.64,18.37,21.35,27.54,32,4.76,5.55,9,6,14.67,1.48Q178.05,22.51,197.42,7.2c.8-.63,1.6-1.26,2.45-1.82a10,10,0,0,1,11.89.14A9.87,9.87,0,0,1,215,17.16c-3.62,9.68-7.39,19.3-11.08,29-5.47,14.32-10.73,28.73-16.43,43-4.32,10.8-11.6,18.7-23.61,21a31.58,31.58,0,0,1-6.07.44c-11.38,0-22.75,0-34.12,0H119v3.2c0,25.29,0,50.58,0,75.87a3.74,3.74,0,0,1-2.52,4c-5.88,2.61-11.7,5.36-18,8.26Zm82-63.37-.39-.39L166.63,57.24c-9.37,7.11-18.83,7.33-28.79,1.11-6.1-3.81-10.69-9.06-15.27-14.41-4.82-5.64-9.75-11.19-14.74-16.91-6.35,7.3-12.62,14.31-18.65,21.52A46.9,46.9,0,0,1,75.7,59.61c-9,5-17.72,4.21-26-1.82C45.82,54.94,42,51.93,38.19,49c-.94-.71-1.92-1.38-2.88-2.08C39.4,59.11,43.68,71,48.41,82.67c2,5,6.16,7.79,11.79,7.79q47.46,0,94.92,0a12.82,12.82,0,0,0,12.56-8.6c.81-2,1.58-4.11,2.35-6.18Q175.31,61.52,180.57,47.35Z" />
      <path d="M254.49,105.85c-4.68,6-9,11.66-13.39,17.24-17,21.61-35.61,41.64-56.75,59.27a5.34,5.34,0,0,0-1.35,3.73c-.09,27.15,0,54.3-.1,81.45,0,13.93-10.6,24.1-24.4,23.73-12.54-.34-22-10.57-22.05-23.93,0-15.87,0-31.74,0-47.6v-4.12c-1,.44-1.74.68-2.39,1a265,265,0,0,1-40,16.28c-1.88.59-2.49,1.44-2.47,3.36.07,10.44.12,20.87,0,31.31-.18,13.91-10.65,24.1-24.15,23.72a22.55,22.55,0,0,1-21.91-21.07c-.39-7.28-.14-14.59-.17-21.88V245c-6.28,0-12.21.13-18.13,0s-9.44-4-9.23-9.52c.19-5.27,4.43-9.16,10-8.89,31.93,1.54,61.52-7,90-20.58,33.15-15.78,60.34-39.08,84.08-66.73A509.37,509.37,0,0,0,236,95.35c.7-1,1.36-2.1,2.32-3.59-3.35-.29-6.27-.62-9.19-.78-4.69-.24-8-3-8.39-7.25a8.48,8.48,0,0,1,6.89-9.54c11.94-2.55,23.89-5.09,35.85-7.51,6.4-1.29,10.9,2.5,10.78,9-.21,12.38-.51,24.77-.81,37.15-.11,4.71-2.83,8-7,8.64-4,.63-7.81-1.93-9.2-6.34C256.29,112.26,255.5,109.32,254.49,105.85Z" />
      <path d="M51.52,213.13V199.25c0-9.24-.07-18.49,0-27.73.09-7,3.18-12.28,9.51-15.32a15.6,15.6,0,0,1,17,1.68A16,16,0,0,1,84.8,171c.08,11.37,0,22.73-.06,34.09,0,.83-.84,2.23-1.49,2.36-10.2,2-20.44,3.91-30.68,5.81A4.54,4.54,0,0,1,51.52,213.13Z" />
      <path d="M141.33,179.67v-3q0-18.18,0-36.36c0-9.81,7.19-17.42,16.41-17.4,9.49,0,16.57,7.47,16.59,17.47,0,4.15.07,8.31-.06,12.45a4.11,4.11,0,0,1-1.14,2.83c-9.87,7.72-19.82,15.34-29.76,23A15.88,15.88,0,0,1,141.33,179.67Z" />
    </svg>
  );
}

function SectionLabel({
  numero,
  texto,
  dark = false,
}: {
  numero: string;
  texto: string;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex items-center gap-3 text-[10px] font-mono tracking-[0.2em] md:text-[11px]"
    >
      <span className="text-gray-500">[ {numero} ]</span>
      <span
        className={`font-bold uppercase ${dark ? "text-white" : "text-gray-900"}`}
      >
        {texto}
      </span>
    </motion.div>
  );
}

function PrimaryButton({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
}) {
  /* Claro: fondo negro que se rellena de blanco. Oscuro: al revés. */
  const shell = dark
    ? "border-[#fcfcfc] bg-[#fcfcfc]"
    : "border-[#1a1a1a] bg-[#1a1a1a]";
  const panel = dark ? "bg-[#0a0a0a]" : "bg-[#fcfcfc]";
  const ink = dark
    ? "text-[#111] group-hover:text-white"
    : "text-white group-hover:text-[#111]";

  return (
    <a
      href={href}
      className={`group relative inline-flex overflow-hidden rounded-md border px-6 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-[0.5px] hover:shadow-[3px_3px_0px_rgba(17,17,17,0.5)] active:translate-y-0 active:shadow-sm ${shell}`}
    >
      <span
        className={`absolute inset-0 -translate-x-[101%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 ${panel}`}
      />
      <span className="relative flex items-center gap-3">
        <BrandMark
          className={`h-[18px] w-[18px] transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:-rotate-12 ${ink}`}
        />
        <span className={`text-[15px] font-medium transition-colors duration-500 ${ink}`}>
          {children}
        </span>
      </span>
    </a>
  );
}

function GhostButton({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-md border px-6 py-3.5 transition-colors duration-300 ${
        dark
          ? "border-white/30 hover:border-white"
          : "border-[#111]/25 hover:border-[#111]"
      }`}
    >
      <span
        className={`absolute inset-0 -translate-x-[101%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 ${
          dark ? "bg-[#fcfcfc]" : "bg-[#111]"
        }`}
      />
      <span
        className={`relative text-[15px] font-medium transition-colors duration-500 ${
          dark
            ? "text-white group-hover:text-[#111]"
            : "text-[#111] group-hover:text-white"
        }`}
      >
        {children}
      </span>
      <ArrowRight
        size={16}
        strokeWidth={1.5}
        className={`relative transition-all duration-500 group-hover:translate-x-1 ${
          dark
            ? "text-white group-hover:text-[#111]"
            : "text-[#111] group-hover:text-white"
        }`}
      />
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    APP                                     */
/* -------------------------------------------------------------------------- */

export default function App() {
  const [showHero, setShowHero] = useState(false);
  const [activeArea, setActiveArea] = useState(2);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowHero(true), 1400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(
      () => setActiveArea((prev) => (prev + 1) % impacto.areas.length),
      3500
    );
    return () => clearInterval(interval);
  }, []);

  const areaLabel = String(activeArea + 1).padStart(2, "0");
  const totalAreas = String(impacto.areas.length).padStart(2, "0");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const cuerpo = [
      `Nombre: ${get("nombre")}`,
      `País / Ciudad: ${get("lugar")}`,
      `Correo: ${get("email")}`,
      `Teléfono: ${get("telefono")}`,
      `Interés: ${get("interes")}`,
      "",
      get("mensaje"),
    ].join("\n");

    const asunto = `Solicitud de ${get("nombre") || "nuevo contacto"}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      asunto
    )}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
  }

  return (
    <main className="w-full overflow-x-hidden bg-[#fcfcfc] font-sans text-[#111]">
      {/* ==================================================================== */}
      {/*                          01 — HERO PRINCIPAL                         */}
      {/* ==================================================================== */}
      <section
        id="inicio"
        className="relative flex min-h-screen w-full flex-col overflow-hidden"
      >
        {/* Fondo */}
        <AnimatePresence>
          {showHero && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 z-0"
            >
              <motion.img
                src={hero.imagen}
                alt=""
                aria-hidden="true"
                initial={{ scale: 1 }}
                animate={{ scale: 1.08 }}
                transition={{ duration: 24, ease: "linear" }}
                className="h-full w-full object-cover grayscale-[25%]"
              />
              {/* Lavado suficiente para que el texto negro respire, sin borrar la foto. */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#fcfcfc] via-[#fcfcfc]/78 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#fcfcfc] via-transparent to-[#fcfcfc]/45" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* HEADER */}
        <motion.header
          initial="initial"
          animate="animate"
          variants={{
            animate: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
          className="relative z-20 w-full px-6 pt-6 md:px-16"
        >
          <motion.h1
            variants={logoWrap}
            aria-label={site.nombre}
            className="w-full origin-bottom"
          >
            {wordmark.map((linea) => (
              <span key={linea} className="block overflow-hidden">
                <motion.span
                  variants={letterBlock}
                  aria-hidden="true"
                  className="block text-[clamp(2.1rem,10.4vw,10.5rem)] leading-[0.9] font-light tracking-[-0.045em] text-[#111]"
                >
                  {linea}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          {/* Sub-nav */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-8 flex items-start justify-between gap-4 text-[10px] font-mono tracking-[0.2em] uppercase md:text-[11px]"
          >
            <div className="w-[18%] text-gray-800">
              {hero.eyebrow.map((linea) => (
                <p key={linea}>{linea}</p>
              ))}
            </div>

            <div className="hidden w-[5%] justify-center pt-1 md:flex">
              <ArrowRight size={14} strokeWidth={1} className="text-gray-400" />
            </div>

            <div className="flex-1 font-mono leading-relaxed text-gray-800 md:w-[26%] md:flex-none">
              <span className="hidden md:block">
                {hero.descripcion.desktop.map((linea, i) => (
                  <span key={linea}>
                    {i > 0 && <br />}
                    {linea}
                  </span>
                ))}
              </span>
              <span className="block md:hidden">
                {hero.descripcion.mobile.map((linea, i) => (
                  <span key={linea}>
                    {i > 0 && <br />}
                    {linea}
                  </span>
                ))}
              </span>
            </div>

            <div className="hidden w-[5%] justify-center pt-1 md:flex">
              <ArrowRight size={14} strokeWidth={1} className="text-gray-400" />
            </div>

            <nav className="hidden w-[26%] md:block">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-gray-800">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-black hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label="Abrir menú de navegación"
              aria-expanded={isMobileMenuOpen}
              className="group z-60 flex shrink-0 flex-col items-end gap-[6px] pt-1"
            >
              <span
                className={`h-[1.5px] bg-black transition-all duration-300 ${
                  isMobileMenuOpen
                    ? "w-8 translate-y-[3.75px] rotate-45"
                    : "w-8 group-hover:w-6"
                }`}
              />
              <span
                className={`h-[1.5px] bg-black transition-all duration-300 ${
                  isMobileMenuOpen
                    ? "w-8 -translate-y-[3.75px] -rotate-45"
                    : "w-8 group-hover:w-10"
                }`}
              />
            </button>
          </motion.div>

          {/* Menú móvil */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute top-full left-0 z-50 w-full border-b border-gray-200 bg-[#fcfcfc] px-6 py-10 shadow-xl md:hidden"
              >
                <ul className="space-y-6 text-sm font-mono tracking-[0.2em] uppercase">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-gray-800 hover:text-black hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>

        {/* CUERPO DEL HERO */}
        <div className="relative z-10 flex w-full flex-1 justify-between gap-10 px-10 pb-32 md:px-16">
          <motion.div
            initial="initial"
            animate="animate"
            variants={{
              animate: {
                transition: { staggerChildren: 0.15, delayChildren: 0.6 },
              },
            }}
            className="mt-16 max-w-[620px] sm:mt-20 md:mt-24"
          >
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-4 text-xs font-mono"
            >
              <span>01</span>
              <span className="h-[1.5px] w-16 bg-black/20" />
            </motion.div>

            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mt-8 text-[2.6rem] leading-[0.98] font-normal tracking-tight md:text-[4.2rem] lg:text-[4.8rem]"
            >
              {hero.titulo.map((linea, i) => (
                <span key={linea}>
                  {i > 0 && <br />}
                  {linea}
                </span>
              ))}
              <span className="mt-3 block text-[1.35rem] leading-[1.15] font-light text-gray-700 md:text-[2rem] lg:text-[2.3rem]">
                {hero.subtitulo}
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mt-7 max-w-[420px] text-[13px] leading-[1.7] text-gray-700 md:text-[15px]"
            >
              {hero.parrafo}
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <PrimaryButton href={hero.ctaPrimario.href}>
                {hero.ctaPrimario.label}
              </PrimaryButton>
              <GhostButton href={hero.ctaSecundario.href}>
                {hero.ctaSecundario.label}
              </GhostButton>
            </motion.div>
          </motion.div>

          {/* Panel derecho */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={{
              animate: {
                transition: { staggerChildren: 0.15, delayChildren: 0.9 },
              },
            }}
            className="mt-16 hidden w-[220px] shrink-0 flex-col gap-10 md:mt-24 md:flex"
          >
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h3 className="text-[10px] font-mono font-bold tracking-widest uppercase">
                {hero.panel.titulo}
              </h3>
              <p className="mt-3 text-[12px] leading-[1.6] text-gray-600">
                {hero.panel.texto.map((linea, i) => (
                  <span key={linea}>
                    {i > 0 && <br />}
                    {linea}
                  </span>
                ))}
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-4"
            >
              {hero.panel.datos.map((dato) => (
                <div key={dato.label}>
                  <p className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                    {dato.label}
                  </p>
                  <p className="text-[13px] font-medium">{dato.valor}</p>
                </div>
              ))}
            </motion.div>

            <motion.a
              href={hero.panel.boton.href}
              variants={fadeUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="group flex items-center gap-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-400 transition-colors duration-300 group-hover:border-black group-hover:bg-[#111]">
                <Plus
                  size={16}
                  strokeWidth={1.5}
                  className="transition-colors duration-300 group-hover:text-white"
                />
              </span>
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase">
                {hero.panel.boton.label}
              </span>
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 1.2 }}
          className="absolute bottom-10 left-[2.5rem] z-10 hidden items-center gap-4 md:left-[4rem] md:flex"
        >
          <span className="flex h-12 w-12 items-center justify-center gap-[4px] rounded-full border border-gray-300">
            <span className="h-[12px] w-[1px] bg-gray-600" />
            <span className="h-[12px] w-[1px] bg-gray-600" />
          </span>
          <span className="text-[10px] font-mono font-semibold tracking-widest text-gray-500 uppercase">
            {hero.scroll}
          </span>
        </motion.div>
      </section>

      {/* ==================================================================== */}
      {/*                        02 — SOBRE NOSOTROS                           */}
      {/* ==================================================================== */}
      <section
        id="sobre-nosotros"
        className="relative z-20 w-full scroll-mt-24 bg-[#fcfcfc] px-8 py-24 md:px-16 md:py-32"
      >
        <div className="mx-auto flex max-w-[1400px] flex-col items-center">
          <SectionLabel
            numero={sobreNosotros.seccion}
            texto={sobreNosotros.etiqueta}
          />

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            className="mt-12 max-w-[1000px] text-center text-[2.2rem] leading-[1.1] font-medium tracking-tight text-[#111] md:text-[3.5rem] lg:text-[4.2rem]"
          >
            {sobreNosotros.titulo.linea1}
            <br className="hidden md:block" /> {sobreNosotros.titulo.linea2}
          </motion.h2>

          <div className="mt-16 grid w-full gap-12 md:mt-24 lg:grid-cols-2 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="flex flex-col justify-center"
            >
              {sobreNosotros.parrafos.map((parrafo) => (
                <p
                  key={parrafo.slice(0, 24)}
                  className="mb-6 text-[15px] leading-[1.8] text-gray-700 md:text-[17px]"
                >
                  {parrafo}
                </p>
              ))}

              <p className="mt-4 text-[10px] font-mono font-bold tracking-[0.2em] text-gray-900 uppercase">
                {sobreNosotros.motivos.titulo}
              </p>

              <motion.ul
                initial="initial"
                whileInView="animate"
                viewport={inView}
                variants={{
                  animate: {
                    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                  },
                }}
                className="mt-5 flex flex-wrap gap-3"
              >
                {sobreNosotros.motivos.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={fadeUp}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="rounded-full border border-gray-300 bg-white/50 px-5 py-2.5 text-[11px] font-medium tracking-wider text-gray-800 uppercase backdrop-blur-sm transition-colors duration-300 hover:border-black hover:bg-black hover:text-white"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
              className="relative order-first aspect-[4/3] w-full overflow-hidden rounded-sm lg:order-last lg:aspect-[4/5]"
            >
              <img
                src={sobreNosotros.imagen}
                alt={sobreNosotros.imagenAlt}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition-all duration-[1200ms] ease-out hover:grayscale-0"
              />
            </motion.div>
          </div>

          <div className="mt-20 hidden w-full items-end justify-between border-t border-gray-200 pt-8 md:flex">
            <p className="text-[10px] font-mono font-medium tracking-widest text-gray-500 uppercase">
              {sobreNosotros.pieIzquierda}
            </p>
            <p className="text-[10px] font-mono font-medium tracking-widest text-gray-500 uppercase">
              {sobreNosotros.pieDerecha}
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/*                       03 — LA REALIDAD EN CUBA                       */}
      {/* ==================================================================== */}
      <section
        id="cuba"
        className="relative z-20 w-full scroll-mt-24 bg-[#f4f4f2] px-8 py-24 md:px-16 md:py-32"
      >
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-sm lg:aspect-auto lg:min-h-[560px]"
          >
            <img
              src={realidadCuba.imagen}
              alt={realidadCuba.imagenAlt}
              loading="lazy"
              className="h-full w-full object-cover grayscale-[40%]"
            />
          </motion.div>

          <div className="flex flex-col justify-center">
            <SectionLabel
              numero={realidadCuba.seccion}
              texto={realidadCuba.etiqueta}
            />

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 1, ease: EASE_OUT_EXPO }}
              className="mt-8 text-[2rem] leading-[1.1] font-medium tracking-tight md:text-[3rem] lg:text-[3.4rem]"
            >
              {realidadCuba.titulo}
            </motion.h2>

            {realidadCuba.parrafos.map((parrafo) => (
              <motion.p
                key={parrafo.slice(0, 24)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="mt-6 text-[15px] leading-[1.8] text-gray-700 md:text-[16px]"
              >
                {parrafo}
              </motion.p>
            ))}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="mt-8 border-l-2 border-[#111] pl-6 text-[16px] leading-[1.6] font-medium text-[#111] md:text-[19px]"
            >
              {realidadCuba.destacado}
            </motion.p>

            <motion.dl
              initial="initial"
              whileInView="animate"
              viewport={inView}
              variants={{
                animate: { transition: { staggerChildren: 0.12 } },
              }}
              className="mt-12 grid grid-cols-1 gap-6 border-t border-gray-300 pt-8 sm:grid-cols-3"
            >
              {realidadCuba.datos.map((dato) => (
                <motion.div
                  key={dato.valor}
                  variants={fadeUp}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <dt className="text-[1.5rem] font-medium tracking-tight">
                    {dato.valor}
                  </dt>
                  <dd className="mt-1 text-[11px] font-mono tracking-wider text-gray-600 uppercase">
                    {dato.label}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/*                    04 — MISIÓN · VISIÓN · PROPÓSITO                  */}
      {/* ==================================================================== */}
      <section
        id="mision"
        className="relative z-20 w-full scroll-mt-24 bg-[#fcfcfc] px-8 py-24 md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel numero={proposito.seccion} texto={proposito.etiqueta} />

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            className="mt-10 max-w-[900px] text-[2.2rem] leading-[1.1] font-medium tracking-tight md:text-[3.4rem]"
          >
            {proposito.titulo}
          </motion.h2>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={inView}
            variants={{
              animate: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
            }}
            className="mt-16 grid gap-px border border-gray-200 bg-gray-200 md:grid-cols-3"
          >
            {proposito.bloques.map((bloque, index) => (
              <motion.article
                key={bloque.clave}
                variants={fadeUp}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="group bg-[#fcfcfc] p-8 transition-colors duration-500 hover:bg-[#0a0a0a] md:p-12"
              >
                <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase transition-colors duration-500 group-hover:text-gray-500">
                  0{index + 1}
                </span>
                <h3 className="mt-6 text-[1.8rem] font-medium tracking-tight transition-colors duration-500 group-hover:text-white md:text-[2.2rem]">
                  {bloque.clave}
                </h3>
                <p className="mt-5 text-[14px] leading-[1.8] text-gray-700 transition-colors duration-500 group-hover:text-gray-300 md:text-[15px]">
                  {bloque.texto}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/*                        05 — CÓMO TRABAJAMOS                          */}
      {/* ==================================================================== */}
      <section
        id="como-trabajamos"
        className="relative z-20 w-full scroll-mt-24 bg-[#fcfcfc] px-8 pb-24 md:px-16 md:pb-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel numero={estrategias.seccion} texto={estrategias.etiqueta} />

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            className="mt-10 text-[2.2rem] leading-[1.1] font-medium tracking-tight md:text-[3.4rem]"
          >
            {estrategias.titulo}
          </motion.h2>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={inView}
            variants={{
              animate: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
            }}
            className="mt-16 grid gap-px border border-gray-200 bg-gray-200 md:grid-cols-2 lg:grid-cols-3"
          >
            {estrategias.items.map((item) => {
              const Icon = iconMap[item.icono];
              return (
                <motion.article
                  key={item.titulo}
                  variants={fadeUp}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="group flex flex-col bg-[#fcfcfc] p-8 transition-colors duration-500 hover:bg-[#f4f4f2] md:p-10"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 transition-colors duration-500 group-hover:border-[#111] group-hover:bg-[#111]">
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="transition-colors duration-500 group-hover:text-white"
                    />
                  </span>
                  <h3 className="mt-8 text-[1.25rem] font-medium tracking-tight md:text-[1.4rem]">
                    {item.titulo}
                  </h3>
                  <p className="mt-4 text-[14px] leading-[1.75] text-gray-600">
                    {item.texto}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/*                       TU CAMINO EN LA COMUNIDAD                      */}
      {/* ==================================================================== */}
      <section
        id="camino"
        className="relative z-20 w-full scroll-mt-24 border-t border-gray-200 bg-[#fcfcfc]"
      >
        <FeatureSteps
          features={camino.pasos}
          title={camino.titulo}
          autoPlayInterval={4000}
          imageHeight="h-[280px] md:h-[420px]"
        />
      </section>

      {/* ==================================================================== */}
      {/*                             06 — VALORES                             */}
      {/* ==================================================================== */}
      <section
        id="valores"
        className="relative z-20 w-full scroll-mt-24 bg-[#0a0a0a] px-8 py-24 text-white md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel numero={valores.seccion} texto={valores.etiqueta} dark />

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            className="mt-10 max-w-[900px] text-[1.9rem] leading-[1.15] font-medium tracking-tight md:text-[3rem]"
          >
            {valores.titulo}
          </motion.h2>

          <motion.ul
            initial="initial"
            whileInView="animate"
            viewport={inView}
            variants={{
              animate: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
            }}
            className="mt-16 grid md:grid-cols-2 md:gap-x-16"
          >
            {valores.items.map((valor, index) => (
              <motion.li
                key={valor}
                variants={fadeUp}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="group flex items-baseline gap-6 border-b border-gray-800 py-6"
              >
                <span className="w-8 shrink-0 text-[10px] font-mono tracking-widest text-[#555]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.5rem] font-medium tracking-tight text-[#777] transition-colors duration-500 group-hover:text-white md:text-[2rem]">
                  {valor}
                </span>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1}
                  className="ml-auto shrink-0 self-center text-[#444] opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:text-gray-300 group-hover:opacity-100"
                />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ==================================================================== */}
      {/*                            07 — PROGRAMAS                            */}
      {/* ==================================================================== */}
      <section
        id="programas"
        className="relative z-20 w-full scroll-mt-24 bg-[#fcfcfc] px-8 py-24 md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel numero={programas.seccion} texto={programas.etiqueta} />

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            className="mt-10 text-[2.2rem] leading-[1.1] font-medium tracking-tight md:text-[3.4rem]"
          >
            {programas.titulo}
          </motion.h2>

          <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
            {programas.items.map((item, index) => (
              <motion.article
                key={item.id}
                id={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{
                  duration: 0.9,
                  ease: EASE_OUT_EXPO,
                  delay: (index % 2) * 0.12,
                }}
                className="group scroll-mt-28"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-gray-100">
                  <img
                    src={item.imagen}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-[1200ms] ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 text-[1.4rem] leading-[1.2] font-medium tracking-tight md:text-[1.8rem]">
                      {item.titulo}
                    </h3>
                    <p className="mt-4 max-w-[440px] text-[14px] leading-[1.75] text-gray-600 md:text-[15px]">
                      {item.texto}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={26}
                    strokeWidth={1}
                    className="mt-8 shrink-0 text-gray-300 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#111]"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/*                         08 — IMPACTO EN CUBA                         */}
      {/* ==================================================================== */}
      <section
        id="impacto"
        className="relative z-30 flex w-full scroll-mt-24 flex-col overflow-hidden bg-[#0a0a0a] text-white"
      >
        {/* Banda fotográfica superior que se funde con el negro */}
        <motion.div
          initial={{ y: "-12%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 0.5 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="pointer-events-none absolute top-0 left-0 z-0 h-[420px] w-full"
          style={{
            maskImage: "linear-gradient(to bottom, black 0%, transparent 92%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 92%)",
          }}
        >
          <img
            src={impacto.bandaImagen}
            alt={impacto.bandaAlt}
            loading="lazy"
            className="h-full w-full object-cover grayscale"
          />
        </motion.div>

        {/* Encabezado */}
        <div className="relative z-10 mb-16 flex flex-col justify-between gap-12 px-8 pt-32 md:px-16 md:pt-48 xl:flex-row xl:items-end">
          <h2 className="max-w-[1100px] text-[1.8rem] leading-[1.15] font-medium tracking-tight text-white md:text-[3rem] lg:text-[3.8rem] xl:text-[4rem]">
            {impacto.titulo.inicio}
            <span className="mx-2 inline-flex translate-y-[-4px] gap-2 align-middle md:mx-4 md:gap-3">
              {[HeartHandshake, Globe, GraduationCap].map((Icon, index) => (
                <span
                  key={index}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-600 bg-black text-gray-400 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black md:h-14 md:w-14"
                >
                  <Icon size={22} strokeWidth={1.5} />
                </span>
              ))}
            </span>
            {impacto.titulo.fin}
          </h2>

          <div className="shrink-0">
            <p className="mb-6 text-[9px] font-mono leading-relaxed tracking-widest text-gray-400 uppercase md:text-[10px]">
              {impacto.tagline.map((linea, i) => (
                <span key={linea}>
                  {i > 0 && <br />}
                  {linea}
                </span>
              ))}
            </p>
            <div className="flex flex-wrap gap-3">
              {impacto.pills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-gray-600 px-5 py-2 text-[9px] font-mono tracking-widest text-gray-300 uppercase transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 h-[1px] w-full bg-gray-800" />

        <div className="relative z-10 flex flex-col lg:flex-row">
          {/* Panel izquierdo: imagen con transición de arena */}
          <div className="flex min-h-[400px] w-full flex-col border-b border-gray-800 p-8 md:min-h-[520px] lg:w-[35%] lg:border-r lg:border-b-0">
            <p className="text-xl tracking-[0.3em] text-gray-500">***</p>

            <div className="relative my-8 flex-1">
              <AnimatePresence mode="wait">
                <SandTransitionImage
                  key={activeArea}
                  src={impacto.areas[activeArea].imagen}
                  alt={impacto.areas[activeArea].alt}
                  className="absolute inset-0 h-full w-full rounded-sm object-cover opacity-80 grayscale"
                />
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#888] uppercase">
              <span className="relative block h-[13px] w-[20px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeArea}
                    initial={{ y: 13, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -13, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 block text-[#888]"
                  >
                    {areaLabel}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-[#333]">/</span>
              <span>{totalAreas}</span>
            </div>
          </div>

          {/* Panel derecho: lista de áreas */}
          <div className="w-full lg:w-[65%]">
            <div className="flex items-center justify-between gap-4 border-b border-gray-800 p-8 text-[10px] font-mono tracking-widest text-gray-400">
              <span className="uppercase">{impacto.barra}</span>
              <span className="relative block h-[13px] w-[70px] shrink-0 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeArea}
                    initial={{ y: 13, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -13, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 block text-right uppercase"
                  >
                    Área {areaLabel}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            <ul className="px-8">
              {impacto.areas.map((area, index) => {
                const isActive = index === activeArea;
                return (
                  <li key={area.nombre} className="border-b border-gray-800/80">
                    <button
                      type="button"
                      onClick={() => setActiveArea(index)}
                      className={`flex w-full items-center justify-between gap-6 py-7 text-left transition-colors duration-500 ${
                        isActive ? "text-white" : "text-[#444] hover:text-[#999]"
                      }`}
                    >
                      <span className="text-xl leading-[1.2] font-medium tracking-tight md:text-[1.75rem]">
                        {area.nombre}
                      </span>
                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.6, rotate: 20 }}
                            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                            className="shrink-0"
                          >
                            <ArrowUpRight
                              size={22}
                              strokeWidth={1}
                              className="text-gray-400"
                            />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="relative z-10 h-[1px] w-full bg-gray-800" />
        <p className="relative z-10 bg-[#0a0a0a] px-8 py-8 text-[10px] font-mono tracking-widest text-gray-500 uppercase">
          {impacto.pie}
        </p>
      </section>

      {/* ==================================================================== */}
      {/*                              09 — ÚNETE                              */}
      {/* ==================================================================== */}
      <section
        id="unete"
        className="relative z-20 w-full scroll-mt-24 bg-[#fcfcfc] px-8 py-24 md:px-16 md:py-32"
      >
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col">
            <SectionLabel numero={unete.seccion} texto={unete.etiqueta} />

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 1, ease: EASE_OUT_EXPO }}
              className="mt-10 text-[2rem] leading-[1.1] font-medium tracking-tight md:text-[3rem]"
            >
              {unete.titulo}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="mt-8 max-w-[520px] text-[15px] leading-[1.8] text-gray-700 md:text-[17px]"
            >
              {unete.parrafo}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <PrimaryButton href={unete.ctaPrimario.href}>
                {unete.ctaPrimario.label}
              </PrimaryButton>
              <GhostButton href={unete.ctaSecundario.href}>
                {unete.ctaSecundario.label}
              </GhostButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
              className="mt-14 hidden aspect-[16/10] w-full overflow-hidden rounded-sm lg:block"
            >
              <img
                src={unete.imagen}
                alt={unete.imagenAlt}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition-all duration-[1200ms] ease-out hover:grayscale-0"
              />
            </motion.div>
          </div>

          {/* Formulario */}
          <motion.div
            id="formulario"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            className="scroll-mt-28 border border-gray-200 bg-white p-8 md:p-12"
          >
            <h3 className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase">
              {unete.formulario.titulo}
            </h3>
            <p className="mt-3 text-[13px] text-gray-600">
              {unete.formulario.nota}
            </p>

            <form onSubmit={handleSubmit} className="mt-10 space-y-7">
              <Field
                name="nombre"
                label={unete.formulario.campos.nombre}
                required
              />
              <div className="grid gap-7 sm:grid-cols-2">
                <Field name="lugar" label={unete.formulario.campos.lugar} />
                <Field
                  name="telefono"
                  label={unete.formulario.campos.telefono}
                  type="tel"
                />
              </div>
              <Field
                name="email"
                label={unete.formulario.campos.email}
                type="email"
                required
              />

              <label className="block">
                <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                  {unete.formulario.campos.interes}
                </span>
                <select
                  name="interes"
                  defaultValue={unete.formulario.opciones[0]}
                  className="mt-3 w-full border-b border-gray-300 bg-transparent py-3 text-[15px] outline-none transition-colors duration-300 focus:border-[#111]"
                >
                  {unete.formulario.opciones.map((opcion) => (
                    <option key={opcion} value={opcion}>
                      {opcion}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                  {unete.formulario.campos.mensaje}
                </span>
                <textarea
                  name="mensaje"
                  rows={4}
                  className="mt-3 w-full resize-none border-b border-gray-300 bg-transparent py-3 text-[15px] outline-none transition-colors duration-300 focus:border-[#111]"
                />
              </label>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="submit"
                  className="group relative overflow-hidden rounded-md border border-[#1a1a1a] bg-[#1a1a1a] px-6 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-[0.5px] hover:shadow-[3px_3px_0px_rgba(17,17,17,0.5)] active:translate-y-0 active:shadow-sm"
                >
                  <span className="absolute inset-0 -translate-x-[101%] bg-[#fcfcfc] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
                  <span className="relative flex items-center gap-3">
                    <BrandMark className="h-[18px] w-[18px] text-white transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:-rotate-12 group-hover:text-[#111]" />
                    <span className="text-[15px] font-medium text-white transition-colors duration-500 group-hover:text-[#111]">
                      {unete.formulario.boton}
                    </span>
                  </span>
                </button>

                <AnimatePresence>
                  {enviado && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="max-w-[260px] text-[12px] leading-[1.6] text-gray-600"
                    >
                      {unete.formulario.exito}{" "}
                      <a
                        href={`mailto:${site.email}`}
                        className="underline hover:text-[#111]"
                      >
                        {site.email}
                      </a>
                      .
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/*                           10 — DONACIONES                            */}
      {/* ==================================================================== */}
      <section
        id="donaciones"
        className="relative z-20 w-full scroll-mt-24 bg-[#f4f4f2] px-8 py-24 md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
              className="order-last aspect-[4/3] w-full overflow-hidden rounded-sm lg:order-first lg:aspect-auto lg:min-h-[520px]"
            >
              <img
                src={donaciones.imagen}
                alt={donaciones.imagenAlt}
                loading="lazy"
                className="h-full w-full object-cover grayscale-[30%]"
              />
            </motion.div>

            <div className="flex flex-col justify-center">
              <SectionLabel
                numero={donaciones.seccion}
                texto={donaciones.etiqueta}
              />

              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 1, ease: EASE_OUT_EXPO }}
                className="mt-8 text-[2rem] leading-[1.1] font-medium tracking-tight md:text-[3rem]"
              >
                {donaciones.titulo}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="mt-6 text-[15px] leading-[1.8] text-gray-700 md:text-[16px]"
              >
                {donaciones.parrafo}
              </motion.p>

              <p className="mt-10 text-[10px] font-mono font-bold tracking-[0.2em] uppercase">
                {donaciones.subtitulo}
              </p>

              <motion.ul
                initial="initial"
                whileInView="animate"
                viewport={inView}
                variants={{
                  animate: { transition: { staggerChildren: 0.09 } },
                }}
                className="mt-6"
              >
                {donaciones.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={fadeUp}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex items-center gap-4 border-b border-gray-300 py-4 text-[15px] text-gray-800"
                  >
                    <span className="h-[1.5px] w-6 shrink-0 bg-[#111]/30" />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <PrimaryButton href={donaciones.ctaPrimario.href}>
                  {donaciones.ctaPrimario.label}
                </PrimaryButton>
                <GhostButton href={donaciones.ctaSecundario.href}>
                  {donaciones.ctaSecundario.label}
                </GhostButton>
              </div>
            </div>
          </div>

          {/* Otras formas de apoyo */}
          <div id="formas-de-apoyo" className="mt-24 scroll-mt-28">
            <p className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase">
              {donaciones.otrasFormas.titulo}
            </p>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={inView}
              variants={{
                animate: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
              }}
              className="mt-8 grid gap-px border border-gray-300 bg-gray-300 sm:grid-cols-2 lg:grid-cols-5"
            >
              {donaciones.otrasFormas.items.map((forma) => {
                const Icon = iconMap[forma.icono];
                return (
                  <motion.div
                    key={forma.label}
                    variants={fadeUp}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="group flex flex-col gap-5 bg-[#f4f4f2] p-8 transition-colors duration-500 hover:bg-[#0a0a0a]"
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      className="text-[#111] transition-colors duration-500 group-hover:text-white"
                    />
                    <span className="text-[13px] leading-[1.5] font-medium transition-colors duration-500 group-hover:text-white">
                      {forma.label}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/*                               CIERRE                                 */}
      {/* ==================================================================== */}
      <section className="relative z-20 flex min-h-[70vh] w-full items-center justify-center overflow-hidden bg-[#0a0a0a] px-8 py-28 text-center text-white md:px-16">
        <img
          src={cierre.imagen}
          alt={cierre.imagenAlt}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 grayscale"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
          className="relative z-10 mx-auto max-w-[900px]"
        >
          <h2 className="text-[2rem] leading-[1.1] font-medium tracking-tight md:text-[3.4rem]">
            {cierre.titulo}
          </h2>
          <p className="mt-6 text-[1.1rem] font-light text-gray-300 md:text-[1.6rem]">
            {cierre.subtitulo}
          </p>
          <p className="mx-auto mt-8 max-w-[560px] text-[15px] leading-[1.8] text-gray-400">
            {cierre.parrafo}
          </p>
          <div className="mt-12 flex justify-center">
            <PrimaryButton href={cierre.boton.href} dark>
              {cierre.boton.label}
            </PrimaryButton>
          </div>
        </motion.div>
      </section>

      {/* ==================================================================== */}
      {/*                                FOOTER                                */}
      {/* ==================================================================== */}
      <footer className="relative z-20 w-full bg-[#0a0a0a] px-8 pt-20 pb-10 text-white md:px-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-14 border-b border-gray-800 pb-16 lg:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <p className="text-[1.6rem] leading-[1.15] font-medium tracking-tight md:text-[2rem]">
                {site.nombre}
              </p>
              <p className="mt-5 max-w-[380px] text-[14px] leading-[1.8] text-gray-400">
                {footer.descripcion}
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-[13px] text-gray-300 transition-colors duration-300 hover:text-white"
                >
                  <Mail size={15} strokeWidth={1.5} />
                  {site.email}
                </a>
                <p className="flex items-center gap-3 text-[13px] text-gray-400">
                  <MapPin size={15} strokeWidth={1.5} />
                  {site.lugar}
                </p>
              </div>
            </div>

            {footer.columnas.map((columna) => (
              <nav key={columna.titulo}>
                <p className="text-[10px] font-mono font-bold tracking-[0.2em] text-gray-500 uppercase">
                  {columna.titulo}
                </p>
                <ul className="mt-6 space-y-3">
                  {columna.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-[14px] text-gray-400 transition-colors duration-300 hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <blockquote className="border-b border-gray-800 py-12 text-center">
            <p className="mx-auto max-w-[720px] text-[1.15rem] leading-[1.5] font-light text-gray-200 md:text-[1.7rem]">
              “{site.versiculo.texto}”
            </p>
            <cite className="mt-5 block text-[10px] font-mono tracking-widest text-gray-500 not-italic uppercase">
              {site.versiculo.cita}
            </cite>
          </blockquote>

          <div className="flex flex-col items-center justify-between gap-4 pt-8 text-[10px] font-mono tracking-widest text-gray-500 uppercase sm:flex-row">
            <p>
              {site.nombre} © {new Date().getFullYear()}
            </p>
            <p>{site.lugar}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*                            CAMPO DE FORMULARIO                             */
/* -------------------------------------------------------------------------- */

function Field({
  name,
  label,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
        {label}
        {required && <span className="text-gray-400"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-3 w-full border-b border-gray-300 bg-transparent py-3 text-[15px] outline-none transition-colors duration-300 focus:border-[#111]"
      />
    </label>
  );
}
