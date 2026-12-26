import styles from "./trust.module.css";

export function Trust() {
  return (
    <section className={`wrap ${styles.trust}`}>
      <div className={styles.columns}>
        <h2 className={styles.heading}>
          Local by design.
          <br /> Open source.
        </h2>
        <div className={styles.prose}>
          <p>
            agentdock watches your GitHub repos for AI coding agents (Claude,
            Codex, Copilot, Cursor, Devin, Jules, Grok) so you can see what is
            working, in review, or queued at a glance.
          </p>
          <p>
            It sits quietly as a small pill in the corner of your screen,
            expands when you want details, and only notifies you when something
            merges, fails, or needs you.
          </p>
          <p>
            It uses your existing GitHub login,{" "}
            <strong>
              only reads your repo status, and keeps everything local on your PC
            </strong>{" "}
            — no separate account and no cloud server.
          </p>
        </div>
      </div>
    </section>
  );
}
