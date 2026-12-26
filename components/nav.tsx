import { DOWNLOAD_URL, GITHUB_URL } from "@/lib/links";
import styles from "./nav.module.css";

export function Nav() {
  return (
    <nav aria-label="Primary" className={`wrap ${styles.nav}`}>
      <a href="#" className={styles.wordmark}>
        {/* next/image serves an SVG as it is, so it would only add JavaScript. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/agentdock-mark.svg"
          width="26"
          height="26"
          alt=""
          aria-hidden="true"
        />
        agentdock
      </a>
      <div className={styles.links}>
        <a href={GITHUB_URL} className={styles.github}>
          GitHub
        </a>
        <a href={DOWNLOAD_URL} className={styles.download}>
          Download
        </a>
      </div>
    </nav>
  );
}
