import { DOWNLOAD_URL, GITHUB_URL } from "@/lib/links";
import styles from "./actions.module.css";

/** The download button and source link, used by the hero and the closing CTA. */
export function Actions() {
  return (
    <div className={styles.actions}>
      <a href={DOWNLOAD_URL} className={styles.primary}>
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
      <a href={GITHUB_URL} className={styles.secondary}>
        View on GitHub{" "}
        <span aria-hidden="true" className={styles.arrow}>
          →
        </span>
      </a>
    </div>
  );
}
