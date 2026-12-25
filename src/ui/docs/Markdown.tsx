import Link from "next/link";
import type { ReactNode } from "react";

import type { Block, Inline } from "@/domain/markdown/parse";

import styles from "./Docs.module.css";

function inline(parts: readonly Inline[]): ReactNode[] {
  return parts.map((part, at) => {
    if (part.type === "text") return part.text;
    if (part.type === "code") return <code key={at}>{part.text}</code>;
    if (part.type === "strong") return <strong key={at}>{inline(part.children)}</strong>;
    if (part.external) {
      return (
        <a key={at} href={part.href} rel="noopener">
          {inline(part.children)}
        </a>
      );
    }
    return (
      <Link key={at} href={part.href}>
        {inline(part.children)}
      </Link>
    );
  });
}

function block(entry: Block, at: number): ReactNode {
  if (entry.type === "heading") {
    const Heading = `h${entry.level}` as const;
    return (
      <Heading key={at} id={entry.id}>
        {inline(entry.children)}
      </Heading>
    );
  }
  if (entry.type === "paragraph") return <p key={at}>{inline(entry.children)}</p>;
  if (entry.type === "code") {
    return (
      <pre key={at}>
        <code>{entry.text}</code>
      </pre>
    );
  }
  if (entry.type === "list") {
    const List = entry.ordered ? "ol" : "ul";
    return (
      <List key={at}>
        {entry.items.map((item, index) => (
          <li key={index}>{inline(item)}</li>
        ))}
      </List>
    );
  }
  return (
    <table key={at}>
      <thead>
        <tr>
          {entry.head.map((cell, index) => (
            <th key={index} scope="col">
              {inline(cell)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {entry.rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, column) => (
              <td key={column}>{inline(cell)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Draws parsed markdown as React elements. Text is always text, so nothing in a page can run. */
export function Markdown({ blocks }: { blocks: readonly Block[] }) {
  return <div className={styles.prose}>{blocks.map(block)}</div>;
}
