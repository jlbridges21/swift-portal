import type { KeyboardEvent } from "react";

/** Hint shown under message composers on devices with a physical keyboard. */
export const CHAT_SEND_HINT = "Enter to send · Shift + Enter for a new line";

/**
 * Phones and tablets without a hardware keyboard: the return key inserts a new
 * line and the Send button sends (people expect that from SMS-style composers).
 */
export function isTouchKeyboardDevice(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
}

/**
 * Shared key handling for every message composer:
 * - Enter sends, Shift+Enter inserts a new line.
 * - Cmd/Ctrl+Enter also sends (older habit from the admin inbox).
 * - Ignored while an IME composition is active (Japanese, Chinese, etc.).
 * - Never sends an empty or whitespace-only message.
 * - On touch keyboards Enter inserts a new line; the Send button sends.
 */
export function handleChatComposerKeyDown(
  e: KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>,
  send: () => void
): void {
  if (e.key !== "Enter") return;
  // keyCode 229 = Safari's composition keydown, which can arrive without isComposing.
  if (e.nativeEvent.isComposing || e.keyCode === 229) return;
  if (e.shiftKey || e.altKey) return;
  const modifier = e.metaKey || e.ctrlKey;
  if (!modifier && isTouchKeyboardDevice()) return;
  e.preventDefault();
  if (!e.currentTarget.value.trim()) return;
  send();
}
