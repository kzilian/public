"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/styles/portfolio/project.module.css";

type Props = { src: string; poster: string; description: string };

/** A silent, looping video that fills the window. */
export default function ProjectVideo({ src, poster, description }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Some browsers refuse to autoplay. The poster and the play button remain.
    videoRef.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={videoRef}
        className={styles.video}
        src={src}
        poster={poster}
        aria-label={description}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className={styles.playButton} onClick={toggle}>
        {playing ? "pause" : "play"}
      </button>
    </>
  );
}
