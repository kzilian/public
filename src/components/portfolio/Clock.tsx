"use client";

import { useEffect, useState } from "react";
import styles from "@/styles/portfolio/bars.module.css";

/** The live date and time in the top bar. Empty until the page has loaded. */
export default function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, []);

  if (!now) return null;

  const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
  const date = now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <time className={styles.clock}>
      <span className={styles.weekday}>{weekday}, </span>
      {date} - {time}
    </time>
  );
}
