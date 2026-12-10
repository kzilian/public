import Link from "next/link";
import Clock from "./Clock";
import styles from "@/styles/portfolio/bars.module.css";

export default function TopBar() {
  return (
    <header className={styles.top}>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/">home</Link>
        <Link href="/about">about</Link>
      </nav>
      <Clock />
    </header>
  );
}
