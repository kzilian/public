import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectVideo from "@/components/portfolio/ProjectVideo";
import { projectPages } from "@/content/projects";
import { getImage } from "@/lib/images";
import { mediaPath } from "@/lib/paths";
import styles from "@/styles/portfolio/project.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectPages.map(({ slug }) => ({ slug }));
}

async function findProject({ params }: Props) {
  const { slug } = await params;
  return projectPages.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, name, subtitle, layout, thumbnail, ...project } = await findProject(props);
  const description = subtitle.join(" ");
  const preview = "images" in project ? project.images[0].name : thumbnail;
  return {
    title: name,
    description,
    openGraph: {
      title: name,
      description,
      type: layout === "video" ? "video.other" : "article",
      images: getImage(slug, preview).small,
    },
  };
}

export default async function ProjectPage(props: Props) {
  const project = await findProject(props);
  const { slug, title, subtitle, text, download } = project;

  return (
    <main className={styles.page}>
      <h1>{title}</h1>
      <p className={styles.subtitle}>
        {subtitle.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      {(text || download) && (
        <div className={styles.text}>
          {text?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {download && (
            <p>
              <a className={styles.link} href={mediaPath(slug, download.file)} target="_blank">
                &gt; {download.label}
              </a>
            </p>
          )}
        </div>
      )}

      {project.layout === "video" ? (
        <ProjectVideo
          src={mediaPath(slug, project.video.file)}
          poster={getImage(slug, project.video.poster).large}
          description={project.video.description}
        />
      ) : (
        <div className={styles.media}>
          {project.images.map(({ name, alt }, index) => {
            const { large, srcSet, width, height } = getImage(slug, name);
            return (
              <img
                key={index}
                src={large}
                srcSet={srcSet}
                sizes="90vw"
                width={width}
                height={height}
                alt={alt}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            );
          })}
        </div>
      )}
    </main>
  );
}
