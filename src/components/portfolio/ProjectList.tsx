import Link from "next/link";
import styles from "@/styles/portfolio/home.module.css";

export type ListProject = { slug: string; name: string; summary: string[] };

type Props = {
  projects: ListProject[];
  highlighted: string | null;
  onHover: (slug: string | null) => void;
};

export default function ProjectList({ projects, highlighted, onHover }: Props) {
  return (
    <ul className={styles.list}>
      {projects.map(({ slug, name, summary }) => (
        <li
          key={slug}
          className={slug === highlighted ? styles.highlighted : undefined}
          onMouseEnter={() => onHover(slug)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(slug)}
          onBlur={() => onHover(null)}
        >
          {/* Without prefetch={false}, the homepage would also load the images of every project page. */}
          <Link href={`/${slug}`} prefetch={false}>
            &gt; {name}
          </Link>
          <p>
            {summary.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </li>
      ))}
    </ul>
  );
}
