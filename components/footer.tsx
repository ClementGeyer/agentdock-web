import {
  AUTHOR_SITE_URL,
  AUTHOR_X_URL,
  GITHUB_URL,
  LICENSE_URL,
  SPONSOR_URL,
} from "@/lib/links";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.row}`}>
        <a href={AUTHOR_X_URL}>Built by Clément Geyer (@cge_dev)</a>
        <div className={styles.links}>
          <a href={AUTHOR_SITE_URL}>clementgeyer.com</a>
          <a href={GITHUB_URL}>GitHub</a>
          <a href={LICENSE_URL}>MIT License</a>
          <a href={SPONSOR_URL} target="_blank" rel="noopener noreferrer">
            Sponsor
          </a>
        </div>
      </div>
    </footer>
  );
}
