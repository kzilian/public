import manifest from "@/content/media.json";
import { mediaPath } from "@/lib/paths";

type Manifest = Record<string, Record<string, { width: number; height: number }> | undefined>;

/** Looks up an image made by `npm run media`. A wrong name stops the build. */
export function getImage(project: string, name: string) {
  const size = (manifest as Manifest)[project]?.[name];
  if (!size) {
    throw new Error(`Image "${name}" of project "${project}" not found. Did you run "npm run media"?`);
  }
  const small = mediaPath(project, `${name}-800.webp`);
  const large = mediaPath(project, `${name}-1600.webp`);
  return {
    ...size,
    thumb: mediaPath(project, `${name}-thumb.webp`),
    small,
    large,
    srcSet: `${small} ${Math.min(800, size.width)}w, ${large} ${size.width}w`,
  };
}
