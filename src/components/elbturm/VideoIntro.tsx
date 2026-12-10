"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/styles/elbturm/intro.module.css";

const FADE_MS = 500; // same as the transition in intro.module.css

type Props = { src: string; poster: string; text: string };

/** A fullscreen video in front of the page. A click, a tap or any key fades it out. */
export default function VideoIntro({ src, poster, text }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"open" | "closing" | "closed">("open");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // If the browser refuses to autoplay, the still image remains.
    videoRef.current?.play().catch(() => {});
  }, []);

  useEffect(() => {
    if (state === "closed") return;
    if (state === "closing") {
      const timer = setTimeout(() => setState("closed"), FADE_MS);
      return () => clearTimeout(timer);
    }
    const close = () => setState("closing");
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [state]);

  if (state === "closed") return null;

  return (
    <button
      type="button"
      className={`${styles.intro} ${state === "closing" ? styles.closing : ""}`}
      onClick={() => setState("closing")}
    >
      <video ref={videoRef} src={src} poster={poster} muted loop playsInline aria-hidden="true" />
      <span>{text}</span>
    </button>
  );
}
