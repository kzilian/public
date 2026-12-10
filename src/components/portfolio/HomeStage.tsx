"use client";

import { useState } from "react";
import Globe, { type GlobeProject } from "./Globe";
import ProjectList, { type ListProject } from "./ProjectList";
import styles from "@/styles/portfolio/home.module.css";

type Props = { projects: (GlobeProject & ListProject)[] };

/** Connects list and globe: hovering a project in one highlights it in the other. */
export default function HomeStage({ projects }: Props) {
  const [listSlug, setListSlug] = useState<string | null>(null);
  const [globeSlug, setGlobeSlug] = useState<string | null>(null);

  return (
    <main className={styles.stage}>
      <ProjectList projects={projects} highlighted={globeSlug} onHover={setListSlug} />
      <Globe projects={projects} focused={listSlug} onHover={setGlobeSlug} />
    </main>
  );
}
