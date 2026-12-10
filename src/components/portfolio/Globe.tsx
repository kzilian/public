"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useGlobeRotation } from "@/hooks/useGlobeRotation";
import { globePlaces, type Place } from "@/lib/globe";
import styles from "@/styles/portfolio/globe.module.css";

export type GlobeProject = {
  slug: string;
  name: string;
  thumb: { src: string; width: number; height: number };
};

type Props = {
  projects: GlobeProject[];
  /** Project to bring to the front */
  focused: string | null;
  onHover: (slug: string | null) => void;
};

const tileTransform = ({ turn, tilt }: Place) =>
  `translate(-50%, -50%) rotateY(${turn}deg) rotateX(${tilt}deg) translateZ(var(--radius))`;

const randomColor = () =>
  `#${Math.floor(Math.random() * 0x1000000)
    .toString(16)
    .padStart(6, "0")}`;

/**
 * The projects as tiles on a turning sphere, with coloured stars in between.
 * Hidden from screen readers and the Tab key, which use the project list.
 */
export default function Globe({ projects, focused, onHover }: Props) {
  const areaRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  // Projects take every second place, stars fill the rest.
  const places = useMemo(() => globePlaces(projects.length), [projects.length]);
  const focusedIndex = projects.findIndex(({ slug }) => slug === focused);
  const target = focusedIndex >= 0 ? places[focusedIndex * 2] : null;

  useGlobeRotation(areaRef, globeRef, { target, paused: hovered !== null });

  // New star colours on every visit, as on the old site.
  useEffect(() => {
    globeRef.current?.querySelectorAll<HTMLElement>(`.${styles.star}`).forEach((star) => {
      star.style.backgroundColor = randomColor();
    });
  }, []);

  const hover = (slug: string | null) => {
    setHovered(slug);
    onHover(slug);
  };

  const caption = projects.find(({ slug }) => slug === (hovered ?? focused))?.name;

  return (
    <div ref={areaRef} className={styles.area} aria-hidden="true">
      <div className={styles.scene}>
        <div ref={globeRef} className={styles.globe}>
          {places.map((place, index) => {
            const project = index % 2 === 0 ? projects[index / 2] : undefined;
            const style = { transform: tileTransform(place) };
            if (!project)
              return <div key={index} className={`${styles.tile} ${styles.star}`} style={style} />;
            return (
              <Link
                key={index}
                href={`/${project.slug}`}
                prefetch={false}
                tabIndex={-1}
                className={styles.tile}
                style={style}
                onPointerEnter={(event) => event.pointerType === "mouse" && hover(project.slug)}
                onPointerLeave={() => hover(null)}
              >
                <img
                  src={project.thumb.src}
                  width={project.thumb.width}
                  height={project.thumb.height}
                  alt=""
                />
              </Link>
            );
          })}
        </div>
      </div>
      <p className={styles.caption}>{caption}</p>
    </div>
  );
}
