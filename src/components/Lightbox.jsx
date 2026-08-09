import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./Lightbox.css";

/**
 * Visualizador em tela cheia. Fecha com Esc ou clique no fundo e navega entre
 * as fotos com as setas — o foco volta para o botão de fechar ao abrir.
 */
export function Lightbox({ photos, index, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const open = index !== null && index >= 0;
  const photo = open ? photos[index] : null;

  useEffect(() => {
    if (!open) return;

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate(1);
      if (event.key === "ArrowLeft") onNavigate(-1);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {open && photo ? (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          style={{ "--accent": photo.accent }}
        >
          <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose}>
            <span className="sr-only">Fechar</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate(-1);
            }}
          >
            <span className="sr-only">Foto anterior</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate(1);
            }}
          >
            <span className="sr-only">Próxima foto</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <motion.figure
            className="lightbox__figure"
            key={photo.src}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.6 }}
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={photo.src}
              width={photo.w}
              height={photo.h}
              alt={photo.alt}
              decoding="async"
            />
            <figcaption>
              <span className="lightbox__era">{photo.era}</span>
              <strong>{photo.caption}</strong>
              <span className="lightbox__detail">{photo.detail}</span>
              <span className="lightbox__count">
                {index + 1} / {photos.length}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
