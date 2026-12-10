"use client";

import { useEffect, useRef } from "react";
import news from "@/content/elbturm/news.json";
import styles from "@/styles/elbturm/bars.module.css";

const SPEED = 75; // pixels per second

function Articles({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className={styles.articles} aria-hidden={hidden}>
      {news.map(({ title, description, url }) => (
        <span key={url} className={styles.article}>
          <a href={url} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
            {title}
          </a>
          {`: ${description} +++`}
        </span>
      ))}
    </div>
  );
}

/** News on the Elbtower, saved in 2025. Shown twice in a row, so that the loop has no gap. */
export default function NewsTicker() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (track) track.style.animationDuration = `${track.scrollWidth / 2 / SPEED}s`;
  }, []);

  return (
    <footer className={styles.ticker} lang="de">
      <div ref={trackRef} className={styles.track}>
        <Articles />
        <Articles hidden />
      </div>
    </footer>
  );
}
