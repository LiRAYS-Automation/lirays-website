import type { MarkdownInstance } from "astro";

export interface Facts {
  title: string;
  description: string;
  for: string;
  role: string;
  time?: string;
  /** When the steps of a service of others were last read in its own pages. */
  reviewed?: string;
}

/** The sections of the documentation and their pages, in the order of the menu. */
const ORDER = [
  {
    name: "First steps",
    about: "What the program is, how to install it, and a first plant that works.",
    folder: "first-steps",
    pages: ["what-it-is", "requirements", "installation", "container", "first-plant"],
  },
  {
    name: "Variables",
    about: "The tree of the plant, and what each value says about itself.",
    folder: "variables",
    pages: ["folders-and-variables", "namespace-builder", "values-and-their-state"],
  },
  {
    name: "Equipment",
    about: "Where the values come from, also in another plant or from your own program.",
    folder: "equipment",
    pages: [
      "integrations",
      "available-plugins",
      "simulator",
      "raspberry-pi-pins",
      "totalizer",
      "conversion-profiles",
      "external-driver",
      "plant-gateways",
    ],
  },
  {
    name: "Views",
    about: "The drawings of the plant from which it is operated.",
    folder: "views",
    pages: ["working-with-views", "view-editor", "widgets", "images-and-symbols"],
  },
  {
    name: "Alarms",
    about: "When to warn, how to attend an alarm, and whom to tell.",
    folder: "alarms",
    pages: ["defining-alarms", "attending-alarms", "notifications", "email", "webhook"],
  },
  {
    name: "History",
    about: "What the plant had before, and what happened in it.",
    folder: "history",
    pages: ["trends", "events"],
  },
  {
    name: "People and access",
    about: "Who gets in, how, and what each one may do.",
    folder: "people",
    pages: [
      "users",
      "roles",
      "your-profile",
      "second-factor",
      "log-in-with-google",
      "log-in-with-microsoft",
      "other-login-providers",
      "control-room-screens",
    ],
  },
  {
    name: "Traceability and security",
    about: "Who did what, how to prove it, and how the plant is protected.",
    folder: "traceability",
    pages: [
      "traceability",
      "audit-trail",
      "reconstruct-an-incident",
      "security",
      "standards-and-regulated-industries",
    ],
  },
  {
    name: "Operation",
    about: "Keeping the server well: its certificate, backups, updates and health.",
    folder: "operation",
    pages: [
      "certificate",
      "backups",
      "updates",
      "health",
      "prometheus-and-grafana",
      "plant-settings",
      "server-settings",
      "problems",
      "tested-sizes",
    ],
  },
  {
    name: "Programs",
    about: "Your own programs, from the terminal to a page of your website.",
    folder: "programs",
    pages: [
      "program-accounts",
      "command-line",
      "python",
      "rust",
      "typescript",
      "rest-api",
      "pages-of-another-site",
    ],
  },
];

/** Each page and this list need each other, so none of this can run while they load. */
const files = () =>
  Object.entries(
    import.meta.glob<MarkdownInstance<Facts>>("../pages/documentation/*/*.md", { eager: true }),
  );

const find = (folder: string, name: string) => {
  const found = files().find(([path]) => path.endsWith(`/${folder}/${name}.md`))?.[1];
  if (!found) throw new Error(`the documentation has no page ${folder}/${name}`);
  return {
    ...found.frontmatter,
    address: `/documentation/${folder}/${name}`,
    headings: found.getHeadings().filter(({ depth }) => depth < 4),
  };
};

/** Every section with its pages. */
export const sections = () =>
  ORDER.map((section) => ({
    ...section,
    pages: section.pages.map((name) => find(section.folder, name)),
  }));

/** Every page in the order of the menu, with its section. */
export const guidePages = () => {
  const pages = sections().flatMap((section) =>
    section.pages.map((page) => ({ ...page, section: section.name })),
  );
  if (pages.length !== files().length)
    throw new Error("a page of the documentation is not in the menu");
  return pages;
};
