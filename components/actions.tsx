"use client";

import { useSyncExternalStore } from "react";
import { DOWNLOAD_URL, GITHUB_URL } from "@/lib/links";
import styles from "./actions.module.css";

/** Whether the visitor is on macOS. */
function isMac() {
  // Only Chromium has `userAgentData`, and TypeScript does not know it yet.
  const { userAgent, userAgentData } = navigator as Navigator & {
    userAgentData?: { platform?: string };
  };
  // Look for "Macintosh", because iPhones say "like Mac OS X". An iPad can pass
  // for a Mac, which does no harm: it can install neither app.
  return userAgentData?.platform
    ? userAgentData.platform === "macOS"
    : userAgent.includes("Macintosh");
}

// The visitor's OS never changes, so there is nothing to watch.
const subscribe = () => () => {};

/** The download buttons and source link, used by the hero and the closing CTA. */
export function Actions() {
  // The page is static: the HTML always has Windows as the primary download,
  // and the visitor's OS applies when React hydrates. Only colors change then,
  // so nothing moves.
  const mac = useSyncExternalStore(subscribe, isMac, () => false);

  return (
    <div className={styles.actions}>
      <a
        href={DOWNLOAD_URL}
        data-primary={mac ? "" : undefined}
        className={styles.download}
      >
        Download for Mac
      </a>
      <a
        href={DOWNLOAD_URL}
        data-primary={mac ? undefined : ""}
        className={styles.download}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M1.2 2.9 6.9 2.1v5.5H1.2V2.9Zm6.5-.9 7.1-1v6.6H7.7V2Zm0 6.4h7.1V15l-7.1-1V8.4Zm-6.5 0h5.7v5.5l-5.7-.8V8.4Z" />
        </svg>
        Download for Windows
      </a>
      <a href={GITHUB_URL} className={styles.source}>
        View on GitHub{" "}
        <span aria-hidden="true" className={styles.arrow}>
          →
        </span>
      </a>
    </div>
  );
}

/** How to open the Mac app the first time. The caller's class sets the margin. */
export function MacNote({ className }: { className: string }) {
  return (
    <p className={`${styles.note} ${className}`}>
      macOS: the app isn&apos;t notarized yet. On first launch, allow it once in
      System Settings → Privacy &amp; Security → Open Anyway.
    </p>
  );
}
