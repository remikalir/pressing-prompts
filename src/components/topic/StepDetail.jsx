import { renderInlineMarkdown } from "../../utils/markdown.js";

// ─── Step Detail ───
// Renders an activity step's `detail` with light structure, so a long step
// can be broken into paragraphs and bulleted lists without changing the data
// shape: `detail` stays a string, which the playlist page and the Markdown
// export also read. The syntax is a small subset of Markdown:
//
//   - a blank line starts a new paragraph
//   - a line beginning "- " is a bulleted list item; consecutive items
//     form one list, and a line just above a list reads as its lead-in
//   - **bold**, *italic*, and [text](url) links, via renderInlineMarkdown
//
// A detail that uses none of this renders as one paragraph, as it always
// has. Added December 2026 for Topic 12's activity steps; it also renders
// the bold labels and paragraph breaks already written into Friend's steps,
// which had been showing as literal asterisks.

export function parseStepDetail(text) {
  if (typeof text !== "string") return [];
  const blocks = [];
  let gap = false; // a blank line came before the next block
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) {
      gap = true;
      continue;
    }
    const last = blocks[blocks.length - 1];
    if (line.startsWith("- ")) {
      const item = line.slice(2).trim();
      if (last && last.type === "list" && !gap) last.items.push(item);
      else blocks.push({ type: "list", items: [item], gap });
    } else {
      blocks.push({ type: "paragraph", text: line, gap });
    }
    gap = false;
  }
  return blocks;
}

// Spacing: a list sits close under the line that introduces it; anything
// after a blank line, or after a list, gets a full paragraph space.
function topMargin(block, prev) {
  if (!prev) return 0;
  if (block.type === "list" && prev.type === "paragraph" && !block.gap) return "4px";
  return "10px";
}

export default function StepDetail({ text }) {
  const blocks = parseStepDetail(text);
  return (
    <>
      {blocks.map((block, i) => {
        const marginTop = topMargin(block, blocks[i - 1]);
        if (block.type === "list") {
          return (
            <ul
              key={i}
              style={{ margin: `${marginTop || 0} 0 0`, paddingLeft: "20px", listStyleType: "disc" }}
            >
              {block.items.map((item, j) => (
                <li
                  key={j}
                  style={{ marginTop: j === 0 ? 0 : "3px", paddingLeft: "2px" }}
                  dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(item) }}
                />
              ))}
            </ul>
          );
        }
        return (
          <p
            key={i}
            style={{ margin: `${marginTop || 0} 0 0` }}
            dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(block.text) }}
          />
        );
      })}
    </>
  );
}
