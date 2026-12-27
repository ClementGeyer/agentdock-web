import type { MouseEventHandler, ReactNode, Ref } from "react";
import type { Scene } from "@/lib/stage-state";
import styles from "./panel.module.css";
import { sceneCounts } from "./scene-counts";

/** Steps done, out of how many. */
type Steps = [number, number];

/** The task each repo shows in each scene. */
const sceneRows: Record<Scene, { agentdock: ReactNode; revlog: ReactNode }> = {
  needs: {
    agentdock: (
      <FailedRow title="Fix OAuth callback redirect" time="12m" issue="#48" />
    ),
    revlog: (
      <CodingRow
        title="Streamline 2-screen Overview"
        time="6m 12s"
        step="Wire channel table"
        model="Claude Opus 5.6 · xhigh"
        steps={[3, 5]}
        issue="#19"
      />
    ),
  },
  coding: {
    agentdock: (
      <CodingRow
        title="Redesign V1 Settings panel"
        time="4m 23s"
        step="Build 4-corner position widget"
        model="Claude Opus 5.6 · xhigh"
        steps={[3, 5]}
        issue="#57"
      />
    ),
    revlog: (
      <CodingRow
        title="Add 30-day revenue sparkline"
        time="2m 41s"
        step="Reconcile daily totals"
        model="Codex"
        steps={[2, 4]}
        issue="#22"
      />
    ),
  },
  review: {
    agentdock: (
      <ReviewRow
        title="Add GitHub Releases auto-updater"
        time="3m"
        detail="CI checks running"
        steps={[4, 5]}
        pr="PR #56"
      />
    ),
    revlog: (
      <ReviewRow
        title="Ship 1-click action logger"
        time="9m"
        detail="Awaiting review"
        steps={[4, 5]}
        pr="PR #21"
      />
    ),
  },
  merged: {
    agentdock: (
      <MergedRow title="Soften collapsed pill outline" time="12m" pr="PR #52" />
    ),
    revlog: (
      <MergedRow title="Deep-black silver theme tokens" time="28m" pr="PR #18" />
    ),
  },
};

/** How long ago each repo last had work done, on its band. */
const lastWork: Record<Scene, { agentdock: string; revlog: string }> = {
  needs: { agentdock: "12m ago", revlog: "6m ago" },
  coding: { agentdock: "4m ago", revlog: "2m ago" },
  review: { agentdock: "3m ago", revlog: "9m ago" },
  merged: { agentdock: "12m ago", revlog: "28m ago" },
};

/**
 * The expanded AgentDock. Shown when the dock around it has `data-open`, and
 * clickable as a whole.
 */
export function Panel({
  scene,
  inert,
  pinRef,
  onClick,
}: {
  scene: Scene;
  inert: boolean;
  pinRef: Ref<HTMLButtonElement>;
  onClick: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-label="AgentDock panel"
      inert={inert}
      onClick={onClick}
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
        {/* Its click bubbles to the panel, so the keyboard can close it too. */}
        <HeaderButton ref={pinRef} label="Unpin" pressed>
          <path d="M6 2.5h4l-.6 4 2.1 2.3H4.5l2.1-2.3L6 2.5ZM8 8.8v4.7" />
        </HeaderButton>
        {/* Decorative, so its click must not reach the panel. */}
        <HeaderButton
          label="Settings"
          onClick={(event) => event.stopPropagation()}
        >
          <path d="M2.5 5h5M11.5 5h2M2.5 11h2M8.5 11h5" />
          <circle cx="9.5" cy="5" r="1.8" />
          <circle cx="6.5" cy="11" r="1.8" />
        </HeaderButton>
      </div>
      <div className={styles.body}>
        {(["agentdock", "revlog"] as const).map((repo) => (
          <div key={repo} className={styles.repo}>
            <div className={styles.band}>
              <span>{repo}</span>
              <span className={styles.lastWork}>{lastWork[scene][repo]}</span>
            </div>
            {sceneRows[scene][repo]}
          </div>
        ))}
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
  onClick?: MouseEventHandler;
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

/** What every row starts with: its mark, then the title and the time. */
function Row({
  tone,
  mark,
  title,
  time,
  children,
}: {
  tone: string;
  mark: ReactNode;
  title: string;
  time: string;
  children: ReactNode;
}) {
  return (
    <div className={`${styles.row} ${tone}`}>
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
        className={styles.mark}
      >
        {mark}
      </svg>
      <div>
        <div className={styles.line}>
          <span className={styles.title}>{title}</span>
          <span className={styles.mono}>{time}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function FailedRow({
  issue,
  ...task
}: {
  title: string;
  time: string;
  issue: string;
}) {
  return (
    <Row
      {...task}
      tone={styles.failed}
      mark={
        <>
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
        </>
      }
    >
      <div className={styles.line}>
        <span className={styles.status}>
          <span className={styles.state}>Checks failed</span>
        </span>
        <span className={styles.mono}>{issue}</span>
      </div>
      <Track fills={[1, 1, 1, 0]} />
    </Row>
  );
}

function CodingRow({
  step,
  model,
  steps,
  issue,
  ...task
}: {
  title: string;
  time: string;
  step: string;
  model: string;
  steps: Steps;
  issue: string;
}) {
  const [done, total] = steps;
  return (
    <Row
      {...task}
      tone={styles.coding}
      mark={<circle cx="7" cy="7" r="3" fill="currentColor" />}
    >
      <div className={styles.status}>
        <span className={styles.state}>Coding</span> · {step}
      </div>
      <Track fills={[1, done / total, 0, 0]} />
      <div className={styles.meta}>
        <span>{model}</span>
        <Refs steps={steps} issue={issue} />
      </div>
    </Row>
  );
}

function ReviewRow({
  detail,
  steps,
  pr,
  ...task
}: {
  title: string;
  time: string;
  detail: string;
  steps: Steps;
  pr: string;
}) {
  return (
    <Row
      {...task}
      tone={styles.review}
      mark={
        // InReviewIcon on the 14×14 grid, so everything is 1 px up and left.
        <>
          <circle
            cx="7"
            cy="7"
            r="5.6"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M4.6 7.2 6.3 8.9 9.5 5.3"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      }
    >
      <div className={styles.status}>
        <span className={styles.state}>In review</span> · {detail}
      </div>
      <Track fills={[1, 1, 0.5, 0]} />
      <div className={styles.meta}>
        <Refs steps={steps} issue={pr} />
      </div>
    </Row>
  );
}

function MergedRow({
  pr,
  ...task
}: {
  title: string;
  time: string;
  pr: string;
}) {
  return (
    <Row
      {...task}
      tone={styles.merged}
      mark={
        <path
          d="M2.8 7.4 5.6 10.2 11.2 4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      }
    >
      <div className={styles.status}>
        <span className={styles.state}>{pr} Merged</span> into main
      </div>
    </Row>
  );
}

/** The steps and the issue or pull request, on the right under the track. */
function Refs({ steps, issue }: { steps: Steps; issue: string }) {
  return (
    <span className={styles.refs}>
      <span className={styles.steps}>{steps.join("/")}</span>
      <span>{issue}</span>
    </span>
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
