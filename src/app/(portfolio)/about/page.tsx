import type { Metadata } from "next";
import { site } from "@/content/site";
import styles from "@/styles/portfolio/project.module.css";

export const metadata: Metadata = { title: "about" };

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <h1>about</h1>
      <div className={styles.text}>
        {site.about.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {site.about.links.map(({ label, href }) => (
          <p key={href}>
            <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer">
              &gt; {label}
            </a>
          </p>
        ))}
      </div>
    </main>
  );
}
