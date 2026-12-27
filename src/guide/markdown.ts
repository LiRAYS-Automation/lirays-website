import { satteri } from "@astrojs/markdown-satteri";

/** The markdown of the documentation: a picture has its text below, and a wide table scrolls. */
export const markdown = satteri({
  hastPlugins: [
    {
      name: "figures-and-tables",
      element: [
        {
          filter: ["p"],
          visit(node, context) {
            const [image, ...rest] = node.children;
            if (image?.type !== "element" || image.tagName !== "img" || rest.length > 0) return;
            const caption = { type: "text" as const, value: String(image.properties.alt ?? "") };
            context.replaceNode(node, {
              type: "element",
              tagName: "figure",
              properties: {},
              children: [
                image,
                { type: "element", tagName: "figcaption", properties: {}, children: [caption] },
              ],
            });
          },
        },
        {
          filter: ["table"],
          visit(node, context) {
            context.wrapNode(node, {
              type: "element",
              tagName: "div",
              properties: { className: ["wide"] },
              children: [],
            });
          },
        },
      ],
    },
  ],
});
