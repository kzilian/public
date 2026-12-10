import HomeStage from "@/components/portfolio/HomeStage";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { getImage } from "@/lib/images";
import styles from "@/styles/portfolio/home.module.css";

export default function HomePage() {
  const items = projects.map(({ slug, name, summary, thumbnail }) => {
    const { thumb, width, height } = getImage(slug, thumbnail);
    return { slug, name, summary, thumb: { src: thumb, width, height } };
  });

  return (
    <>
      <h1 className={styles.srOnly}>{site.name}</h1>
      <HomeStage projects={items} />
    </>
  );
}
