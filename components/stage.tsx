"use client";

import { type ReactNode, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { type Scene, type StageState, stateFromQuery } from "@/lib/stage-state";
import { Panel } from "./panel";
import { Pill } from "./pill";
import styles from "./stage.module.css";
import {
  DoneIcon,
  InReviewIcon,
  NeedsInputIcon,
  WorkingIcon,
} from "./status-icons";
import { Taskbar } from "./taskbar";

const sceneButtons: {
  value: Scene;
  label: string;
  /** Replaces the label on mobile, where there is less room. */
  shortLabel?: string;
  mark: ReactNode;
  /** The color of the dot that replaces the mark on mobile. */
  dot: string;
}[] = [
  {
    value: "needs",
    label: "Needs you",
    mark: <NeedsInputIcon cropped />,
    dot: "#F87171",
  },
  {
    value: "coding",
    label: "Coding",
    mark: <WorkingIcon cropped />,
    dot: "#FBBF24",
  },
  {
    value: "review",
    label: "In review",
    shortLabel: "Review",
    mark: <InReviewIcon cropped />,
    dot: "#60A5FA",
  },
  {
    value: "merged",
    label: "Merged",
    mark: <DoneIcon cropped />,
    dot: "#9BE8BC",
  },
];

// The query string only changes with a page load, so there is nothing to watch.
const subscribe = () => () => {};

/** The interactive preview toolbar, and the Windows 11 desktop with AgentDock. */
export function Stage() {
  // The page is static: the HTML always holds the default state, and the query
  // applies when React hydrates.
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const [changes, setChanges] = useState<Partial<StageState>>({});
  const { scene, open } = { ...stateFromQuery(search), ...changes };

  const pillRef = useRef<HTMLButtonElement>(null);
  const pinRef = useRef<HTMLButtonElement>(null);

  function change(next: Partial<StageState>) {
    setChanges((previous) => ({ ...previous, ...next }));
  }

  // What was clicked in the dock becomes inert, so keyboard focus moves to its
  // counterpart. `flushSync` makes that one focusable first.
  function openFromPill() {
    flushSync(() => change({ open: true }));
    pinRef.current?.focus();
  }

  function closeFromPanel() {
    flushSync(() => change({ open: false }));
    pillRef.current?.focus();
  }

  return (
    <section aria-label="AgentDock on a Windows 11 desktop" className="wrap">
      <div
        role="group"
        aria-label="Interactive preview controls"
        className={styles.toolbar}
      >
        <div className={styles.left}>
          <span className={styles.label}>Interactive preview</span>
          <div role="group" aria-label="Dock state" className={styles.scenes}>
            {sceneButtons.map(({ value, label, shortLabel, mark, dot }) => (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={scene === value}
                onClick={() => change({ scene: value })}
                className={styles.scene}
              >
                <span className={styles.desktopOnly}>{mark}</span>
                <span
                  className={`${styles.mobileOnly} ${styles.dot}`}
                  style={{ backgroundColor: dot }}
                />
                {shortLabel ? (
                  <>
                    <span className={styles.desktopOnly}>{label}</span>
                    <span className={styles.mobileOnly}>{shortLabel}</span>
                  </>
                ) : (
                  label
                )}
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-label="Dock view" className={styles.views}>
          <button
            type="button"
            aria-pressed={open}
            onClick={() => change({ open: true })}
            className={`${styles.view} ${styles.desktopOnly}`}
          >
            Expanded
          </button>
          <button
            type="button"
            aria-pressed={!open}
            onClick={() => change({ open: false })}
            className={`${styles.view} ${styles.desktopOnly}`}
          >
            Pill
          </button>
          {/* On mobile, one button replaces the two above. It never goes away,
              so it keeps the keyboard focus. */}
          <button
            type="button"
            onClick={() => change({ open: !open })}
            className={`${styles.viewText} ${styles.mobileOnly}`}
          >
            {open ? "Show pill" : "Show panel"}
          </button>
        </div>
      </div>

      <div className={styles.frame}>
        <div className={styles.desktop}>
          <Taskbar />
          <div
            className={styles.dock}
            data-open={open ? "" : undefined}
            data-scene={scene}
          >
            <Panel
              scene={scene}
              inert={!open}
              pinRef={pinRef}
              onClick={closeFromPanel}
            />
            <Pill
              ref={pillRef}
              scene={scene}
              inert={open}
              onClick={openFromPill}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
