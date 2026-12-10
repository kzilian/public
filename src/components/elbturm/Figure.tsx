import { mediaPath } from "@/lib/paths";
import styles from "@/styles/elbturm/page.module.css";

type Props = {
  file: string;
  alt: string;
  /** Raises contrast and brightness, for example 1.2 */
  boost?: number;
  eager?: boolean;
};

export default function Figure({ file, alt, boost, eager = false }: Props) {
  return (
    <img
      className={styles.figure}
      src={mediaPath("elbturm", file)}
      alt={alt}
      width={2000}
      height={1205}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      style={boost ? { filter: `contrast(${boost}) brightness(${boost})` } : undefined}
    />
  );
}
