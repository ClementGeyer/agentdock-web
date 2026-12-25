"use client";

import { type ReactNode, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { type Scene, type StageState, stateFromQuery } from "@/lib/stage-state";
import { Panel } from "./panel";
import { Pill } from "./pill";
import styles from "./stage.module.css";
import { NeedsInputIcon, WorkingIcon } from "./status-icons";
import { Taskbar } from "./taskbar";

const sceneButtons: { value: Scene; label: string; mark: ReactNode }[] = [
  { value: "needs", label: "Needs you", mark: <NeedsInputIcon cropped /> },
  { value: "coding", label: "Coding", mark: <WorkingIcon cropped /> },
];

// The query string only changes with a page load, so there is nothing to watch.
const subscribe = () => () => {};

/** The Windows 11 desktop with AgentDock, and the preview capsule under it. */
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
    <section
      aria-label="AgentDock on a Windows 11 desktop"
      className={styles.stage}
    >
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

      <div role="group" aria-label="Preview controls" className={styles.capsule}>
        <div role="group" aria-label="Dock state" className={styles.scenes}>
          {sceneButtons.map(({ value, label, mark }) => (
            <button
              key={value}
              type="button"
              aria-pressed={scene === value}
              onClick={() => change({ scene: value })}
              className={`${styles.control} ${styles.scene}`}
            >
              {mark}
              {label}
            </button>
          ))}
        </div>
        <span aria-hidden="true" className={styles.rule} />
        <button
          type="button"
          onClick={() => change({ open: !open })}
          className={`${styles.control} ${styles.view}`}
        >
          {open ? "Show pill" : "Show panel"}
        </button>
      </div>
    </section>
  );
}
