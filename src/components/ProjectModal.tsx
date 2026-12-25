import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from "react";
import { createPortal } from "react-dom";
import { FaGithub } from "react-icons/fa";
import { MdChevronLeft, MdChevronRight, MdClose } from "react-icons/md";
import type { Project, ProjectShot } from "../config";
import "./styles/ProjectModal.css";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const EXIT_MS = 260;
const SWIPE_PX = 45;

interface Props {
  project: Project;
  onClose: () => void;
}

/** Tells the smooth-scroll owner (Navbar) to freeze the page while a pop-up is open. */
const announce = (open: boolean) =>
  window.dispatchEvent(new CustomEvent("project-modal", { detail: { open } }));

const ProjectModal = ({ project, onClose }: Props) => {
  const shots = useMemo<ProjectShot[]>(
    () =>
      project.gallery?.length
        ? project.gallery
        : [{ src: project.image, thumb: project.image, width: 0, height: 0, caption: project.title }],
    [project]
  );
  const tags = useMemo(
    () => project.technologies.split(",").map((t) => t.trim()).filter(Boolean),
    [project]
  );
  const count = shots.length;
  const linkLabel = project.linkLabel ?? "View code on GitHub";

  const [index, setIndex] = useState(0);
  const [closing, setClosing] = useState(false);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const pressedBackdrop = useRef(false);
  const closingRef = useRef(false);

  const shot = shots[index];
  const isLoaded = Boolean(loaded[shot.src]);

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(onClose, reduced ? 0 : EXIT_MS);
  }, [onClose]);

  const markLoaded = (src: string) =>
    setLoaded((state) => (state[src] ? state : { ...state, [src]: true }));

  // Freeze the page behind the pop-up and hand focus back to the trigger on close.
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.classList.add("pm-lock");
    announce(true);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      root.classList.remove("pm-lock");
      announce(false);
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  // Keyboard: Esc closes, arrows browse, Tab stays inside the dialog.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (count > 1 && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault();
        if (e.key === "ArrowRight") next();
        else prev();
        return;
      }
      const dialog = dialogRef.current;
      if (e.key !== "Tab" || !dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialog.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [count, next, prev, requestClose]);

  // Warm up the neighbouring screenshots so browsing feels instant.
  useEffect(() => {
    if (count < 2) return;
    [index + 1, index - 1].forEach((i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = shots[(i + count) % count].src;
    });
  }, [index, count, shots]);

  // Keep the active thumbnail centred in its strip (without scrolling the page).
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [index]);

  const onTouchStart = (e: ReactTouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: ReactTouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || count < 2) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) next();
      else prev();
    }
  };

  // Close on a click that both starts and ends on the backdrop (not on a drag out of the dialog).
  const onBackdropDown = (e: ReactMouseEvent) => {
    pressedBackdrop.current = e.target === e.currentTarget;
  };
  const onBackdropClick = (e: ReactMouseEvent) => {
    if (pressedBackdrop.current && e.target === e.currentTarget) requestClose();
    pressedBackdrop.current = false;
  };

  return createPortal(
    <div
      className={`pm-overlay${closing ? " is-closing" : ""}`}
      onMouseDown={onBackdropDown}
      onClick={onBackdropClick}
      data-lenis-prevent
    >
      <div
        className="pm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        aria-describedby="pm-desc"
        ref={dialogRef}
      >
        <header className="pm-head">
          <div className="pm-heading">
            <h2 id="pm-title">{project.title}</h2>
            <p className="pm-category">{project.category}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="pm-close"
            onClick={requestClose}
            aria-label="Close"
            data-cursor="disable"
          >
            <MdClose />
          </button>
        </header>

        <div className="pm-body">
          <section className="pm-gallery" aria-label={`${project.title} screenshots`}>
            <div className="pm-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
              <div
                className="pm-stage-glow"
                style={{ backgroundImage: `url("${shot.thumb}")` }}
                aria-hidden="true"
              />
              {!isLoaded && <div className="pm-loader" aria-hidden="true" />}
              <img
                key={shot.src}
                className={`pm-shot${isLoaded ? " is-loaded" : ""}`}
                src={shot.src}
                width={shot.width || undefined}
                height={shot.height || undefined}
                alt={shot.caption}
                decoding="async"
                draggable={false}
                onLoad={() => markLoaded(shot.src)}
                onError={() => markLoaded(shot.src)}
              />
              {isLoaded && <span key={`scan-${shot.src}`} className="pm-scanline" aria-hidden="true" />}

              {count > 1 && (
                <>
                  <button
                    type="button"
                    className="pm-nav pm-nav-prev"
                    onClick={prev}
                    aria-label="Previous screenshot"
                    data-cursor="disable"
                  >
                    <MdChevronLeft />
                  </button>
                  <button
                    type="button"
                    className="pm-nav pm-nav-next"
                    onClick={next}
                    aria-label="Next screenshot"
                    data-cursor="disable"
                  >
                    <MdChevronRight />
                  </button>
                </>
              )}
            </div>

            <div className="pm-caption-row" aria-live="polite">
              {count > 1 && (
                <span className="pm-counter">
                  {index + 1} / {count}
                </span>
              )}
              <p className="pm-caption">{shot.caption}</p>
            </div>

            {count > 1 && (
              <div className="pm-thumbs" ref={thumbsRef}>
                {shots.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    className={`pm-thumb${i === index ? " is-active" : ""}`}
                    onClick={() => setIndex(i)}
                    aria-label={`Show screenshot ${i + 1} of ${count}`}
                    aria-current={i === index ? "true" : undefined}
                    data-cursor="disable"
                  >
                    <img src={s.thumb} alt="" loading="lazy" decoding="async" draggable={false} />
                  </button>
                ))}
              </div>
            )}
          </section>

          <aside className="pm-info">
            <p id="pm-desc" className="pm-desc">
              {project.description}
            </p>
            {tags.length > 0 && (
              <ul className="pm-tags" aria-label="Tools and features">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
            {project.galleryNote && <p className="pm-note">{project.galleryNote}</p>}
          </aside>

          {/* Sibling of the gallery (not inside .pm-info) so it can stay pinned on phones. */}
          <div className="pm-actions">
            <a
              className="pm-github"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
            >
              <FaGithub aria-hidden="true" />
              <span>{linkLabel}</span>
              {/* The icon is hidden from screen readers, so name GitHub here when the label doesn't. */}
              <span className="pm-visually-hidden">
                {/github/i.test(linkLabel) ? "" : " on GitHub"} (opens in a new tab)
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ProjectModal;
