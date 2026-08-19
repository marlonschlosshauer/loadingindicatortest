"use client";

import { useLinkStatus } from "next/link";
import { createPortal } from "react-dom";

export function NavigationIndicatorPortal() {
  const { pending } = useLinkStatus();

  if (!pending || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div className="navigation-indicator" role="status" aria-live="polite">
      <span className="navigation-indicator__spinner" aria-hidden="true" />
      <span>Rendering the next page…</span>
    </div>,
    document.body,
  );
}
