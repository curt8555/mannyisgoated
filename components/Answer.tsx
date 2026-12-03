import type { Part } from "@/content/faq";

/** Renders an FAQ answer: paragraphs and lists, with bold leads where the source has them. */
export default function Answer({ parts }: { parts: Part[] }) {
  return (
    <>
      {parts.map((p, i) => {
        if (typeof p === "string") return <p key={i}>{p}</p>;
        const L = p.ordered ? "ol" : "ul";
        return (
          <L key={i}>
            {p.list.map((it, j) => (
              <li key={j}>{typeof it === "string" ? it : <><b>{it[0]}</b> {it[1]}</>}</li>
            ))}
          </L>
        );
      })}
    </>
  );
}
