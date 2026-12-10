import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTypescript,
  { ignores: [".next/**", "out/**", "originals/**", "next-env.d.ts"] },
  // Images are already optimised by scripts/optimize-media.mjs, and a static
  // export has no image server, so plain <img> is the right choice here.
  { rules: { "@next/next/no-img-element": "off" } },
];

export default config;
