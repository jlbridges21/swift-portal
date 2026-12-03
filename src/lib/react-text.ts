import { isValidElement, type ReactNode } from "react";

/**
 * Plain text of a React node tree (strings, numbers, arrays, and element children), used to
 * mirror visible FAQ answers into JSON-LD with the same wording. Server-side only; ignores
 * components that compute their text at render time.
 */
export function nodeText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode };
    return nodeText(props.children);
  }
  return "";
}

/** Collapse whitespace so JSX line breaks don't leak into structured data. */
export function cleanText(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}
