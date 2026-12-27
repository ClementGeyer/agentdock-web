import { AUTHOR_X_URL, FEEDBACK_EMAIL_URL, SPONSOR_URL } from "@/lib/links";
import styles from "./support.module.css";

export function Support() {
  return (
    <section className={`wrap ${styles.support}`}>
      <div className={styles.columns}>
        <h2 className={styles.heading}>
          Tips are welcome,
          <br /> never expected.
        </h2>
        <div>
          <p className={styles.prose}>
            agentdock is free, open source, and built solo. If you find it
            useful, you can leave a one-time tip on GitHub Sponsors to say
            thanks.
          </p>
          <a
            href={SPONSOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.tip}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="1.4"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 13.4 2.9 8.3a3.2 3.2 0 0 1 0-4.5 3.2 3.2 0 0 1 4.5 0L8 4.4l.6-.6a3.2 3.2 0 0 1 4.5 0 3.2 3.2 0 0 1 0 4.5Z" />
            </svg>
            Leave a tip
          </a>
          <p className={styles.feedback}>
            Feedback? <a href={FEEDBACK_EMAIL_URL}>Email me</a> or reach me on{" "}
            <a href={AUTHOR_X_URL} target="_blank" rel="noopener noreferrer">
              X
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
