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

export type ProjectImage = {
  name: string;
  /** Describes the image for people who cannot see it */
  alt: string;
  /** In a grid: takes half of the row instead of a third */
  half?: boolean;
  caption?: string;
  credits?: string;
};

/** A project with a page made from the shared template */
export type ProjectPage = ProjectBase & {
  /** Heading of the project page */
  title: string;
  subtitle: string[];
  text?: string[];
  /** Longer texts with headings, shown below the images in two columns */
  sections?: { title: string; paragraphs: string[] }[];
  /** A file in public/media/<slug> to open from the page */
  download?: { label: string; file: string };
} & (
    | {
        layout: "images";
        images: ProjectImage[];
        /** Number of images next to each other. Below each other if left out, and on phones. */
        columns?: 3;
      }
    | { layout: "video"; video: { file: string; poster: string; description: string } }
  );

/** A project with its own design and its own page in src/app */
export type StandaloneProject = ProjectBase & { layout: "standalone" };

export type Project = ProjectPage | StandaloneProject;

export const projects: Project[] = [
  {
    layout: "images",
    slug: "sloppy-studio",
    name: "Sloppy Studio - Politecnico di Milano",
    summary: ["masterclass on domesticating ai for architecture", "together with Agostino Nickl"],
    thumbnail: "poster",
    title: "Sloppy Studio",
    subtitle: [
      "Domesticating AI for Architecture.",
      "Masterclass, Advanced School of Architecture, Politecnico di Milano, 22-29.1.2026",
    ],
    columns: 3,
    images: [
      {
        name: "poster",
        half: true,
        alt: "Poster with a blue cloth flowing down a marble staircase, next to a framed painting",
        caption: "Sloppy Studio Poster.",
        credits: "Kaspar Zilian, Agostino Nickl",
      },
      {
        name: "plan-and-section",
        half: true,
        alt: "Line drawing of the building, with the suite highlighted in blue",
        caption:
          "Via Brera 19: Schematic Plan and Section. Highlighted is the Mockup Suite in the Exhibition.",
        credits: "Agostino Nickl, Kaspar Zilian",
      },
      {
        name: "raoul-duke-1",
        alt: "A still life on pink fur, in front of an open building with iridescent walls",
        caption: "Suite for Raoul Duke, from Fear and Loathing in Las Vegas.",
        credits: "Zexian Liu, Yemei Sun",
      },
      {
        name: "raoul-duke-2",
        alt: "A lamp in the shape of an animal, in front of a translucent model of the building",
        caption: "Suite for Raoul Duke, from Fear and Loathing in Las Vegas.",
        credits: "Zexian Liu, Yemei Sun",
      },
      {
        name: "raoul-duke-3",
        alt: "A pink bed with a lizard on it, under a tent of iridescent fabric",
        caption: "Suite for Raoul Duke, from Fear and Loathing in Las Vegas.",
        credits: "Zexian Liu, Yemei Sun",
      },
      {
        name: "kevin-mccallister-1",
        alt: "Detail of a painting of a boy, in front of a room lined with tinsel and foil",
        caption: "Suite for Kevin McCallister, from Home Alone 2: Lost in New York.",
        credits: "Regina Jedrzejek, Mariam Mestiashvili",
      },
      {
        name: "kevin-mccallister-2",
        alt: "A pattern of red, black and white tiles, in front of a bathroom covered in foil",
        caption: "Suite for Kevin McCallister, from Home Alone 2: Lost in New York.",
        credits: "Regina Jedrzejek, Mariam Mestiashvili",
      },
      {
        name: "kevin-mccallister-3",
        alt: "A cake patterned like a tiled box, on a glazed table in front of foil",
        caption: "Suite for Kevin McCallister, from Home Alone 2: Lost in New York.",
        credits: "Regina Jedrzejek, Mariam Mestiashvili",
      },
      {
        name: "danny-torrance-1",
        alt: "A red curtain above a floor with a black and white geometric pattern",
        caption: "Suite for Danny Torrance, from The Shining.",
        credits: "Digvi Ankit Patel, Haiwen Wu",
      },
      {
        name: "danny-torrance-2",
        alt: "A column in a stone frame, in front of a patterned carpet",
        caption: "Suite for Danny Torrance, from The Shining.",
        credits: "Digvi Ankit Patel, Haiwen Wu",
      },
      {
        name: "danny-torrance-3",
        alt: "Two birds on a patterned floor that leads to a staircase",
        caption: "Suite for Danny Torrance, from The Shining.",
        credits: "Digvi Ankit Patel, Haiwen Wu",
      },
      {
        name: "exhibition-opening",
        alt: "Visitors listening to two speakers between walls of small images",
        caption: "Sloppy Studio Exhibition: Opening.",
        credits: "Yi Xing Chow",
      },
      {
        name: "exhibition-text-prompts",
        alt: "White walls covered with sheets of text",
        caption: "Sloppy Studio Exhibition: Room of Text Prompts.",
        credits: "Yi Xing Chow",
      },
      {
        name: "exhibition-mockup-suite",
        alt: "A white room with printed views on the walls and open books on a table",
        caption: "Sloppy Studio Exhibition: Mockup Suite with Views.",
        credits: "Yi Xing Chow",
      },
    ],
    sections: [
      {
        title: "Motivation",
        paragraphs: [
          "Artificial Intelligence (AI) and Large Language Models (LLMs) are poised to disrupt design disciplines, including architecture. While CAD might reassure architects that the digital world can be adequately addressed in three dimensions, AI’s latent spaces span hundreds or thousands. While architects cannot engage with this world directly through CAD, they might do so by coding or prompting. When LLM-based AI models are given an image or text as input, they generate responses in the form of text, images, and, with some specialised models, even volumes. These responses are probabilistic, and probable responses to generic prompts help explain the flood of generic architectural imagery and imaginaries online – so-called AI slop. Sloppy Studio explores architectural design methods, schemas, and processes to tease out specific responses from such generic models.",
        ],
      },
      {
        title: "Task",
        paragraphs: [
          "Students were provided with a design schema to guide their design engagement with generative AI – designing for a specific character, drawing from a specific collection, and dramatizing a specific place. In terms of character, students were assigned one of 12 canonical film characters. In terms of collection, the Pinacoteca di Brera is, quite literally, a building-shaped crate of paintings: a dataset seized during the Napoleonic secularization. Spending a full day there, equipped with smartphones and their characters' point of view, students collected materials, textures, atmospheres, subjects, and objects. In terms of location, all projects are sited in a 1950s building directly opposite the Pinacoteca. After alternating periods of dereliction and redevelopment since the late 2000s – following the shelving of plans for both a hotel and a members’ club – the property is now projected to reopen in 2026 as a luxury hotel. Over the week, students experimented hands-on with visual coding workflows using ComfyUI and architectural prompting with Nano Banana Pro over Gemini; on the theoretical side, with concepts such as latent space, notions of control, and the problematics of authorship. Designs were developed through a set of exercises that alienate, recombine, and synthesize given elements until they become a clear design proposition. The process did not use traditional programs, such as 2D imaging or 3D modelling software. Instead, students were encouraged to prompt with smartphone photographs of hand sketches or a 1:1 mock-up of an exemplary suite.",
        ],
      },
      {
        title: "Results",
        paragraphs: [
          "In less than 4 days of designing, students developed 10 characteristic proposals, close to 100 views, and more than 1000 text and image prompts. The Masterclass ended with an exhibition, in which three dedicated spaces – a room of text prompts, a room of image prompts, and a mocked-up 1:1 hotel suite with many views – invited visitors to retrace otherwise opaque AI design processes. Sloppy Studio highlighted the importance for architects and architecture students to learn not only to use but also to develop their individual way of ‘playing’ these AI models – inventing novel design methods, developing robust processes, and sharpening their writing as a modality of architectural expression.",
        ],
      },
      {
        title: "Comments from students",
        paragraphs: [
          "“The most interesting part was the process of “extraction”: … we established character-specific biases – chaos, hallucinations, casinos, and pink carpets. Then we combined these biases with elements collected from the Pinacoteca di Brera, continuously refining and adjusting the prompts to extract them one by one as usable design materials, and finally synthesized them step by step into creative designs full of modern sensibility. This is a completely different way of thinking about design.” – Yemei and Zexian",
          "“The most stimulating aspect was considering AI as a ‘third member’ of the working group: a collaborator with whom we had an in-depth dialogue about the film and the character. A partner with whom it is sometimes complex to interface, since the quality of the result intrinsically depends on the precision of the language used in the prompts. This experience reminded us that, even in the digital age, human words and choices maintain a central role in every phase of architectural design.” – Jasmine and Gaia",
          "“The question is not whether to use AI or not, but how to ‘domesticate’ it. … Authorship stops being a closed, individual act and becomes a system of decisions, filters, and critical positions. The more specific, situated knowledge we bring in, the more the process refines itself, and becomes ours. This process pulls it away from the generic, and opens space for a more intentional and less automated creativity.” – Domenica and Patricia",
          "“One must learn to be precise at the right moments and deliberately general when necessary. Crafting the appropriate prompt requires a significant process of abstraction from the reality we know as architects: it is about choosing the right words, even when sometimes everything seems random. It is not possible to give specific measurements usually defined in centimeters, therefore, it is necessary to create new methods to communicate spatial dimensions, such as percentages or proportions. … Working intensively for just one week made us understand the value of AI, it lies in its ability to expand architectural imagination rather than replace it and it has redefined our role as designers: no longer only authors but directors of an entirely new technological process.” – Lisa and Francesca",
          "“The masterclass allowed us to deepen into AI space and its use modalities, understanding its potential not only as a tool, but as an alternative way of thinking. In fact, despite AI being commonly used in order to accelerate everyday tasks, its strength relies not only on its mechanical use, but as a new expansion of our mind and thoughts. The amount of ideas contained inside the latent space, yet not discovered but ‘latent’ in an undefined boundary, can be conceived as a pocket accessible by anyone by pronouncing the right words. Words, just words. They are the key triggering AI and leading to the discovery of any kind of path and direction, driven by our keyboard only. We, as architects, have the chance to instaurate a new era for the architectural design, in which architecture is no more derived by the figure of a drawing; instead, architecture becomes dialogue, a narrative that tells the story of our project. A building that is words before appearance and thoughts before making.” – Tiziano and Alireza",
          "“Through this course, I learned to use AI not as a replacement for design thinking, but as a powerful tool for visualization and as a complementary instrument within the design workflow. One of the most important shifts for me was learning to construct architectural space gradually, starting from a very small and precise element, such as the corner of a wall or a skylight, and expanding toward a complete spatial vision. I had never approached architecture from such a simple and detailed starting point, and this method fundamentally changed my design mindset.” – Fabian",
        ],
      },
      {
        title: "Credits",
        paragraphs: [
          "Visiting Professor: Agostino Nickl, currently Assistant Professor for Architectural Intelligence at the Design, Data and Society Group, Faculty of Architecture and the Built Environment, TU Delft.",
          "Teaching Assistant: Kaspar Zilian",
          "ASA Assistant: Yi Xing Chow",
          "Programme: Sloppy Studio was an ASA Masterclass, part of the Honors Program Advanced School of Architecture (ASA) at Politecnico di Milano. ASA is an ‘add-on’ training course that runs parallel to the university’s Master’s Programs in the disciplines of architecture, urban planning, and design. The mission of ASA is to strengthen and develop the figure of future architects, landscape architects, building engineers, and planners through design and research activities, including two Masterclasses and a long professional internship.",
        ],
      },
    ],
  },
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
    images: [
      { name: "cover-spread", alt: "Cover of the book, front and back, green lettering on white" },
      { name: "spread-02", alt: "Title page" },
      { name: "spread-03", alt: "Contents, colophon and preface" },
      {
        name: "spread-04",
        alt: "A photograph of animals gathered under a lamp, opposite a line inviting the reader in",
      },
      { name: "spread-05", alt: "Act I, title spread in green" },
      { name: "spread-06", alt: "Act I, dialogue and two charts" },
      { name: "spread-07", alt: "Act I, dialogue" },
      { name: "spread-08", alt: "Act I, dialogue" },
      { name: "spread-09", alt: "Act I, dialogue and a photograph of a crowd" },
      { name: "spread-10", alt: "End of Act I" },
      { name: "spread-11", alt: "Act II, title spread in green" },
      { name: "spread-12", alt: "Act II, dialogue and a photograph of yellow shapes in a dark hall" },
      { name: "spread-13", alt: "Act II, dialogue" },
      { name: "spread-14", alt: "Act II, dialogue and a photograph of the earth seen from the moon" },
      { name: "spread-15", alt: "Act II, dialogue" },
      { name: "spread-16", alt: "Interlude, Dionysus and Athena enter" },
      { name: "spread-17", alt: "Interlude, dialogue" },
      { name: "spread-18", alt: "Interlude, a pie chart on overtime and a photograph of parked cars" },
      { name: "spread-19", alt: "End of Act II" },
      { name: "spread-20", alt: "Act III, title spread in green" },
      { name: "spread-21", alt: "Act III, dialogue and a line chart" },
      { name: "spread-22", alt: "Act III, dialogue" },
      { name: "spread-23", alt: "Act III, dialogue and a photograph of hands" },
      { name: "spread-24", alt: "Act III, dialogue and a green chart" },
      { name: "spread-25", alt: "Act III, dialogue" },
      { name: "spread-26", alt: "Act III, dialogue and a table" },
      { name: "spread-27", alt: "Act III, dialogue and a blue rectangle" },
      { name: "spread-28", alt: "Act III, dialogue" },
      { name: "spread-29", alt: "Act III, dialogue and a photograph of people seen from behind" },
      { name: "spread-30", alt: "Act III, closing text and a photograph of objects in the air" },
      { name: "spread-31", alt: "End of Act III" },
      { name: "spread-32", alt: "Last page with the title of the book" },
    ],
  },
];

export const projectPages = projects.filter((p): p is ProjectPage => p.layout !== "standalone");
