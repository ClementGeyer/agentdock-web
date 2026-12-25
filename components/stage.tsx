"use client";

import {
  Fragment,
  type PointerEvent,
  type ReactNode,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { type Scene, type StageState, stateFromQuery } from "@/lib/stage-state";
import { Panel } from "./panel";
import { Pill } from "./pill";
import styles from "./stage.module.css";
import { Taskbar } from "./taskbar";

const OPEN_DELAY = 60;
const CLOSE_DELAY = 220;

const PINNED = { open: true, pinned: true };
const HOVERED = { open: true, pinned: false };
const CLOSED = { open: false, pinned: false };

const sceneLabels: [Scene, string][] = [
  ["needs", "Needs you"],
  ["coding", "Coding"],
  ["asleep", "All asleep"],
];

// The query string only changes with a page load, so there is nothing to watch.
const subscribe = () => () => {};

/** The Windows 11 desktop with AgentDock, and the preview controls under it. */
export function Stage() {
  // The page is static: the HTML always holds the default state, and the query
  // applies when React hydrates.
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const [changes, setChanges] = useState<Partial<StageState>>({});
  const { scene, open, pinned } = { ...stateFromQuery(search), ...changes };

  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pillRef = useRef<HTMLButtonElement>(null);
  const pinRef = useRef<HTMLButtonElement>(null);

  function change(next: Partial<StageState>) {
    setChanges((previous) => ({ ...previous, ...next }));
  }

  function setView(view: typeof PINNED) {
    clearTimeout(hoverTimer.current);
    change(view);
  }

  function setViewAfter(delay: number, view: typeof PINNED) {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => change(view), delay);
  }

  function openOnHover(event: PointerEvent) {
    // A finger also "enters" the pill, but its tap is a click.
    if (event.pointerType !== "touch") setViewAfter(OPEN_DELAY, HOVERED);
  }

  // The button that was pressed becomes inert, so keyboard focus moves to its
  // counterpart. `flushSync` makes that one focusable first.
  function pinFromPill() {
    flushSync(() => setView(PINNED));
    pinRef.current?.focus();
  }

  function unpin() {
    flushSync(() => setView(CLOSED));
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
            onPointerEnter={() => clearTimeout(hoverTimer.current)}
            onPointerLeave={() => {
              if (!pinned) setViewAfter(CLOSE_DELAY, CLOSED);
            }}
            // Hovering puts the panel over the pill before most clicks land, so
            // a click anywhere in the unpinned panel pins it too.
            onClick={open && !pinned ? () => setView(PINNED) : undefined}
          >
            <Panel
              scene={scene}
              pinned={pinned}
              inert={!open}
              pinRef={pinRef}
              onUnpin={unpin}
            />
            <Pill
              ref={pillRef}
              scene={scene}
              inert={open}
              onPointerEnter={openOnHover}
              onClick={pinFromPill}
            />
          </div>
        </div>
      </div>

      <div role="group" aria-label="Preview controls" className={styles.controls}>
        <span className={styles.group}>
          <Control pressed={open} onClick={() => setView(PINNED)}>
            Expanded panel
          </Control>
          <Dot />
          <Control pressed={!open} onClick={() => setView(CLOSED)}>
            Collapsed pill
          </Control>
        </span>
        <span aria-hidden="true" className={styles.rule} />
        <span className={styles.group}>
          {sceneLabels.map(([value, label], index) => (
            <Fragment key={value}>
              {index > 0 && <Dot />}
              <Control
                pressed={scene === value}
                onClick={() => change({ scene: value })}
              >
                {label}
              </Control>
            </Fragment>
          ))}
        </span>
      </div>
    </section>
  );
}

function Control({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={styles.control}
    >
      {children}
    </button>
  );
}

function Dot() {
  return (
    <span aria-hidden="true" className={styles.dot}>
      ·
    </span>
  );
}
