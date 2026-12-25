import styles from "./stage.module.css";

/** Reserves the place of the Windows 11 desktop. Empty until it is built. */
export function Stage() {
  return (
    <section
      aria-label="AgentDock on a Windows 11 desktop"
      className={styles.stage}
    />
  );
}
