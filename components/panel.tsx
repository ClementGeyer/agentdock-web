import type { ReactNode, Ref } from "react";
import type { Scene } from "@/lib/stage-state";
import styles from "./panel.module.css";
import { sceneCounts } from "./scene-counts";

type CodingTask = {
  title: string;
  time: string;
  step: string;
  /** How much of the coding segment is filled, from 0 to 1. */
  progress: number;
  model: string;
  steps: string;
  issue: string;
};

const codingTasks: CodingTask[] = [
  {
    title: "Move model and effort under track",
    time: "4m 23s",
    step: "Read the docs and update status icons",
    progress: 0.43,
    model: "Claude Opus 5.6 · xhigh",
    steps: "3/7",
    issue: "#45",
  },
  {
    title: "Soften the collapsed pill outline",
    time: "1m 08s",
    step: "Update rim tokens in styles.css",
    progress: 0.25,
    model: "Claude Sonnet 5.6 · high",
    steps: "1/4",
    issue: "#46",
  },
];

/** The expanded AgentDock. Shown when the dock around it has `data-open`. */
export function Panel({
  scene,
  pinned,
  inert,
  pinRef,
  onUnpin,
}: {
  scene: Scene;
  pinned: boolean;
  inert: boolean;
  pinRef: Ref<HTMLButtonElement>;
  onUnpin: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-label="AgentDock panel"
      inert={inert}
      className={styles.panel}
    >
      <div className={styles.header}>
        <div className={styles.counts}>
          {sceneCounts[scene].map(({ Icon, label }, index) => (
            <span key={index} className={styles.count}>
              <Icon />
              {label}
            </span>
          ))}
        </div>
        {/* Unpinned, the click is left to the dock, which pins on any click. */}
        <HeaderButton
          ref={pinRef}
          label={pinned ? "Unpin" : "Pin"}
          pressed={pinned}
          onClick={pinned ? onUnpin : undefined}
        >
          <path d="M6 2.5h4l-.6 4 2.1 2.3H4.5l2.1-2.3L6 2.5ZM8 8.8v4.7" />
        </HeaderButton>
        <HeaderButton label="Settings">
          <path d="M2.5 5h5M11.5 5h2M2.5 11h2M8.5 11h5" />
          <circle cx="9.5" cy="5" r="1.8" />
          <circle cx="6.5" cy="11" r="1.8" />
        </HeaderButton>
      </div>
      <div className={styles.body}>
        {scene === "asleep" ? (
          <>
            <Repo name="agentdock" />
            <Repo name="portfolio_2026" />
            <Repo name="freelance-hub" />
          </>
        ) : (
          <Repo name="agentdock">
            {scene === "needs" && <FailedRow />}
            {(scene === "needs" ? codingTasks.slice(0, 1) : codingTasks).map(
              (task) => (
                <CodingRow key={task.issue} task={task} />
              ),
            )}
            <div className={styles.queue}>1 more task in queue</div>
          </Repo>
        )}
      </div>
    </div>
  );
}

function HeaderButton({
  label,
  pressed,
  ref,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  ref?: Ref<HTMLButtonElement>;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={styles.headerButton}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </button>
  );
}

function Repo({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <div className={styles.repo}>
      <div className={styles.band}>{name}</div>
      {children}
    </div>
  );
}

function FailedRow() {
  return (
    <div className={`${styles.row} ${styles.failed}`}>
      <Mark>
        <path
          d="M7 2.4 11.6 7 7 11.6 2.4 7Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M7 4.75v2.15"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="7" cy="8.75" r="0.7" fill="currentColor" />
      </Mark>
      <div className={styles.task}>
        <div className={styles.line}>
          <span className={styles.title}>Fix OAuth callback redirect</span>
          <span className={styles.mono}>12m</span>
        </div>
        <div className={styles.line}>
          <span className={styles.status}>
            <span className={styles.state}>Checks failed</span>
          </span>
          <span className={styles.mono}>#48</span>
        </div>
      </div>
      <Track fills={[1, 1, 1, 0]} />
    </div>
  );
}

function CodingRow({ task }: { task: CodingTask }) {
  return (
    <div className={`${styles.row} ${styles.coding}`}>
      <Mark>
        <circle cx="7" cy="7" r="3" fill="currentColor" />
      </Mark>
      <div className={styles.task}>
        <div className={styles.line}>
          <span className={styles.title}>{task.title}</span>
          <span className={styles.mono}>{task.time}</span>
        </div>
        <div className={styles.status}>
          <span className={styles.state}>Coding</span> · {task.step}
        </div>
        <Track fills={[1, task.progress, 0, 0]} />
        <div className={styles.meta}>
          <span>{task.model}</span>
          <span className={styles.refs}>
            <span className={styles.steps}>{task.steps}</span>
            <span>{task.issue}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={styles.mark}
    >
      {children}
    </svg>
  );
}

/** Progress through queued, coding, review and merged, each from 0 to 1. */
function Track({ fills }: { fills: [number, number, number, number] }) {
  return (
    <div className={styles.track}>
      {fills.map((fill, index) => (
        <span key={index} className={styles.segment}>
          <i style={{ transform: `scaleX(${fill})` }} />
        </span>
      ))}
    </div>
  );
}
