const ESCAPED: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

/** The HTML of a line of Markdown with bold, code and links, such as a fact at the top of a page. */
export const inline = (text: string): string =>
  text
    .replace(/[&<>"]/g, (sign) => ESCAPED[sign] ?? sign)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
