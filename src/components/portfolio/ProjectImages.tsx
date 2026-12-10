import type { ProjectImage } from "@/content/projects";
import { getImage } from "@/lib/images";
import styles from "@/styles/portfolio/project.module.css";

type Props = { slug: string; images: ProjectImage[]; columns?: 3 };

export default function ProjectImages({ slug, images, columns }: Props) {
  // The first row loads right away, the rest while scrolling.
  const firstRow = columns ?? 1;

  return (
    <div className={columns ? styles.grid : styles.column}>
      {images.map(({ name, alt, caption, credits }, index) => {
        const { large, srcSet, width, height } = getImage(slug, name);
        return (
          <figure key={index}>
            <img
              src={large}
              srcSet={srcSet}
              sizes={columns ? "(max-width: 600px) 90vw, 30vw" : "90vw"}
              width={width}
              height={height}
              alt={alt}
              loading={index < firstRow ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
            {caption && (
              <figcaption>
                {caption}
                {credits && <span>{credits}</span>}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
