import {
  AUTHOR_X_URL,
  FEEDBACK_EMAIL_URL,
  GITHUB_URL,
  SPONSOR_URL,
} from "@/lib/links";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.row}`}>
        <a href={AUTHOR_X_URL} target="_blank" rel="noopener noreferrer">
          Built by Clément Geyer (@clem_cc0)
        </a>
        <div className={styles.links}>
          <a href={GITHUB_URL}>GitHub</a>
          <a href={SPONSOR_URL} target="_blank" rel="noopener noreferrer">
            Sponsor
          </a>
          <a href={FEEDBACK_EMAIL_URL}>Feedback</a>
        </div>
      </div>
    </footer>
  );
}
