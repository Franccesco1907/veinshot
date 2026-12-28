"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./ProjectFilm.module.css";

/**
 * Silent loop of a live product. It loads when it reaches the viewport, plays
 * only while it can be seen and can be paused. With reduced motion it stays on
 * its poster until the visitor asks for it.
 */
export function ProjectFilm({
  src,
  poster,
  label,
  labels,
}: {
  src: string;
  poster: string;
  label: string;
  labels: { play: string; pause: string };
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const pausedByVisitor = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    pausedByVisitor.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let inViewport = false;
    let covered = false;

    const watch = (element: Element, rootMargin: string, onChange: (inside: boolean) => void) => {
      const observer = new IntersectionObserver(
        (entries) => {
          onChange(entries[entries.length - 1].isIntersecting);
          if (!inViewport || covered) video.pause();
          else if (!pausedByVisitor.current) video.play().catch(() => {});
        },
        { rootMargin },
      );
      observer.observe(element);
      return observer;
    };

    const observers = [watch(video, "0px", (inside) => (inViewport = inside))];
    // A sticky band slides over this one, which stays in the viewport underneath.
    const nextBand = video.closest("article")?.nextElementSibling;
    if (nextBand) {
      observers.push(
        watch(nextBand, "0px 0px -70% 0px", (inside) => {
          covered = inside && getComputedStyle(nextBand).position === "sticky";
        }),
      );
    }
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    pausedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        className={styles.film}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={styles.toggle}
        aria-label={playing ? labels.pause : labels.play}
        onClick={toggle}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
          {playing ? <path d="M4 3h4v14H4zM12 3h4v14h-4z" /> : <path d="M5 2.5v15L18 10z" />}
        </svg>
      </button>
    </>
  );
}
