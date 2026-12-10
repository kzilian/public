// All projects, in the order of the list on the homepage.
// The globe, the list and the project pages are generated from this file.
// How to add a project: see README.md.

type ProjectBase = {
  /** Address of the page, and name of the folder in public/media */
  slug: string;
  /** Name in the homepage list and on the globe */
  name: string;
  /** Short description in the homepage list, one entry per line */
  summary: string[];
  /** Image on the globe */
  thumbnail: string;
};

/** A project with a page made from the shared template */
export type ProjectPage = ProjectBase & {
  /** Heading of the project page */
  title: string;
  subtitle: string[];
  text?: string[];
  /** A file in public/media/<slug> to open from the page */
  download?: { label: string; file: string };
} & (
    | { layout: "images"; images: { name: string; alt: string }[] }
    | { layout: "video"; video: { file: string; poster: string; description: string } }
  );

/** A project with its own design and its own page in src/app */
export type StandaloneProject = ProjectBase & { layout: "standalone" };

export type Project = ProjectPage | StandaloneProject;

export const projects: Project[] = [
  {
    layout: "standalone",
    slug: "elbturm",
    name: "Elbturm",
    summary: [
      "diploma project on the unfinished elbtower in hamburg, ethz",
      "together with Lida Freudenreich",
    ],
    thumbnail: "tower",
  },
  {
    layout: "images",
    slug: "white-elephants-trans",
    name: "White Elephants Trans Article",
    summary: ["article for trans46 - spolia", "together with Lida Freudenreich"],
    thumbnail: "we1",
    title: "White Elephants",
    subtitle: ["Article for the trans 46 issue Spolia.", "Collaboration with Lida Freudenreich"],
    images: [
      { name: "we1", alt: "Opening spread of the article White Elephants in trans 46" },
      { name: "we2", alt: "Second spread, columns of text with photographs of buildings" },
      { name: "we3", alt: "Third spread, columns of text with photographs of buildings" },
      { name: "we4", alt: "Last page of the article, opposite an advertisement for archithese" },
    ],
  },
  {
    layout: "images",
    slug: "flower-shelf",
    name: "Shelf for a Tall Flower",
    summary: ["shelf in 3mm steel"],
    thumbnail: "shelf2",
    title: "shelf for a tall flower",
    subtitle: ["or; shelf for a french glass", "in 3mm steel, 28.26kg"],
    images: [
      { name: "shelf2", alt: "Steel shelf on a white wall, holding books and a vase with tall branches" },
      { name: "shelf1", alt: "Detail of the steel sheet below the branches" },
      { name: "shelf3", alt: "The shelf from above, with the glass vase, branches and flowers" },
      { name: "shelf4", alt: "Detail of the steel sheet above a row of books" },
      { name: "shelf5", alt: "Books in the shelf, seen from the side" },
    ],
  },
  {
    layout: "images",
    slug: "digital-mannerism",
    name: "Digital Mannerism",
    summary: [
      "research project on generative systems and the question of the reference",
      "chair of digital architectonics, ethz",
    ],
    thumbnail: "coco_vase",
    title: "Digital Mannerism",
    subtitle: ["or: a postmodern thriller (2023-2024)"],
    text: [
      "Digital Mannerism is a body of work I developed on the relation of reference-based design methods and the topic of the original. The project explores the interplay of style and order and brings us closer to the wonderful world of mannerism.",
      "The attempts of ordering styles and breaking diffusion models produced in addition to the 3D printed fragments - a scarf.",
      'Beyond composing these essays in a magazine, the project introduces the contemporary "diffusion" workflow. Architectural elements and other explorations based with fine-tuned text-to-image referencing (textual inversion and stable diffusion). These "diffusion based" references were then translated with various image-to-3D models such as Zero-1-to-3, Dream-Gaussian and the depth-map model MiDaS. The 3D models were then rendered out in Blender.',
      "A selection of the architectural element series has been brought to life with full color SLS prints.",
      "Project supervision by the Chair of Digital Architectonics at ETH Zurich.",
    ],
    download: { label: "explore the project further (pdf, 25 mb)", file: "digital-mannerism.pdf" },
    images: [
      { name: "dm_k", alt: "The magazine on the scarf, overlaid with its list of essays" },
      { name: "dm_j", alt: "Quote: This is what we see in most architectural renders today" },
      { name: "dm_i", alt: "Magazine page Beauty and the Beast or the Imitation and the Original" },
      { name: "dm_a", alt: "Open magazine with a series of columns and a column in a garden" },
      { name: "dm_h", alt: "Magazine pages on the scarf, overlaid with a quote in French and English" },
      { name: "dm_g", alt: "3D printed fragments, with a quote on diffusion models and the colour red" },
      { name: "dm_f", alt: "Detail of the scarf, with a quote on style and order" },
      { name: "dm_e", alt: "Quote on the bias of diffusion models, over leaves and a column" },
      {
        name: "dm_d",
        alt: "Open magazine at the essay About Column Books and the Dialectics of the Reference",
      },
      { name: "dm_c", alt: "Quote from Ruskin, The Stones of Venice, over a column" },
      { name: "dm_b", alt: "The magazine Digital Mannerism on the scarf" },
      { name: "dm_a", alt: "Open magazine with a series of columns and a column in a garden" },
    ],
  },
  {
    layout: "video",
    slug: "trans-video",
    name: "Trans Projections",
    summary: ["video installation for the trans44 vernissage"],
    thumbnail: "vase",
    title: "trans #44",
    subtitle: ["Video Installation for the trans #44 vernissage."],
    video: {
      file: "projection.mp4",
      poster: "poster",
      description: "A green vase turning slowly in a dark, domed hall",
    },
  },
  {
    layout: "images",
    slug: "bench-aalto",
    name: "Bench for Aalto",
    summary: ["new bench for a belgian office"],
    thumbnail: "aalto2",
    title: "Aalto Bench",
    subtitle: ["Bench for an office with two spare Aalto stools"],
    text: ["Two Aalto stools fixed together with a single shelf element."],
    images: [
      { name: "aalto1", alt: "The finished bench outdoors, a grey top with two red stripes on yellow legs" },
      { name: "aalto2", alt: "3D scan of the bench from below" },
      { name: "aalto3", alt: "3D scan of the bench standing upright" },
      { name: "aalto4", alt: "3D scan of the bench from the side" },
      { name: "aalto5", alt: "3D scan of the bench from above" },
      { name: "aalto6", alt: "3D scan of the underside with its legs spread out" },
    ],
  },
  {
    layout: "images",
    slug: "gordian-tale",
    name: "Gordian Tale",
    summary: [
      "a satyre in three acts",
      "text + images: kamil wróbel + kaspar zilian",
      "graphic design + pixel font: olt.lab / krzysztof wróbel",
    ],
    thumbnail: "cover",
    title: "Gordian Tale or the Babylonian Confusion",
    subtitle: [
      "Greek Satyre in three Acts.",
      "Collaboration with Kamil Wróbel (olt.lab)",
      "Graphic Design by Krzysztof Wróbel (olt.lab)",
    ],
    images: [{ name: "cover-spread", alt: "Cover of the book, front and back, green lettering on white" }],
  },
];

export const projectPages = projects.filter((p): p is ProjectPage => p.layout !== "standalone");
