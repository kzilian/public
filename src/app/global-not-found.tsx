import type { Metadata } from "next";
import Link from "next/link";
import TopBar from "@/components/portfolio/TopBar";
import { site } from "@/content/site";
import { publicPath } from "@/lib/paths";
import "@/styles/portfolio/globals.css";
import bars from "@/styles/portfolio/bars.module.css";
import styles from "@/styles/portfolio/project.module.css";

export const metadata: Metadata = {
  title: `not found - ${site.name}`,
  icons: publicPath("icon.svg"),
};

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <TopBar />
        <main className={styles.page}>
          <h1>not found</h1>
          <p className={styles.subtitle}>This page does not exist.</p>
          <Link className={styles.link} href="/">
            &gt; back to the projects
          </Link>
        </main>
        <footer className={bars.bottom}>{site.footer}</footer>
      </body>
    </html>
  );
}
