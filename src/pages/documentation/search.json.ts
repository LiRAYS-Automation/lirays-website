import { guidePages } from "../../guide/pages.ts";

/** What the search of the documentation looks in: each page and each of its headings. */
export const GET = () =>
  Response.json(
    guidePages().flatMap(({ title, description, section, address, headings }) => [
      { title, about: description, place: section, address },
      ...headings.map(({ text, slug }) => ({
        title: text,
        about: "",
        place: title,
        address: `${address}#${slug}`,
      })),
    ]),
  );
