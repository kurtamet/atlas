"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

const noop = () => () => {};

/**
 * Renders full-screen layers (sheets, dialogs) at the top of the page instead of inside the map drawer:
 * iOS Safari clips position:fixed children of a scrolling container, which cut off the top of the sheet.
 * Stays inside .atlas-root so the theme variables still apply.
 */
export default function Portal({ children }: { children: ReactNode }) {
  const host = useSyncExternalStore(noop, () => document.querySelector(".atlas-root"), () => null);
  return host ? createPortal(children, host) : null;
}
