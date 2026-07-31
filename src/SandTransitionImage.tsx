import { useEffect, useRef, useState } from "react";
import { usePresence } from "motion/react";

const SAND_DURATION = 900;

/**
 * Imagen que entra y sale con un efecto de arena/partículas hecho con filtros SVG.
 * Debe usarse como hijo directo de <AnimatePresence mode="wait"> y llevar `key`.
 */
export default function SandTransitionImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [isPresent, safeToRemove] = usePresence();
  const filterId = useRef(
    `sand-${Math.round(Math.random() * 1e9).toString(36)}`
  ).current;

  /* 1 = totalmente disperso en arena, 0 = imagen sólida */
  const [scatter, setScatter] = useState(1);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / SAND_DURATION, 1);
      /* entrando: ease-out cuártico hacia la imagen — saliendo: cúbico hacia el polvo */
      setScatter(isPresent ? Math.pow(1 - t, 4) : Math.pow(t, 3));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else if (!isPresent) {
        safeToRemove?.();
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPresent, safeToRemove]);

  const displace = 150 * scatter;
  const dx = (isPresent ? -30 : 30) * scatter;
  const dy = (isPresent ? -80 : 120) * scatter;
  const blur = 6 * scatter;
  const opacity = Math.max(0, 1 - scatter * 1.2);

  return (
    <>
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter
            id={filterId}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.8"
              numOctaves="4"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={displace}
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feOffset in="displaced" dx={dx} dy={dy} result="drifted" />
            <feGaussianBlur in="drifted" stdDeviation={blur} result="softened" />
            <feColorMatrix
              in="softened"
              type="matrix"
              values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${opacity} 0`}
            />
          </filter>
        </defs>
      </svg>

      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={className}
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
        style={{ filter: `url(#${filterId})`, willChange: "filter" }}
      />
    </>
  );
}
