const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "http://localhost:3000";

/** Address of a file in public. Includes the subfolder used on GitHub Pages. */
export function publicPath(file: string): string {
  return `${BASE_PATH}/${file}`;
}

/** Address of a file in public/media. */
export function mediaPath(project: string, file: string): string {
  return publicPath(`media/${project}/${file}`);
}
