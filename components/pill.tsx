import { type ComponentProps, Fragment } from "react";
import type { Scene } from "@/lib/stage-state";
import styles from "./pill.module.css";
import { sceneCounts } from "./scene-counts";

/** The collapsed AgentDock. Faded out when the dock around it has `data-open`. */
export function Pill({
  scene,
  ...props
}: { scene: Scene } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label="Open AgentDock"
      className={styles.pill}
      {...props}
    >
      {sceneCounts[scene].map(({ Icon, label }, index) => (
        <Fragment key={index}>
          {index > 0 && <span className={styles.divider} />}
          <span className={styles.count}>
            <Icon />
            {label}
          </span>
        </Fragment>
      ))}
    </button>
  );
}
