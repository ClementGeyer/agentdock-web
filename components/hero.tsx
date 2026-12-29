import { SPONSOR_URL } from "@/lib/links";
import { Actions, MacNote } from "./actions";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={`wrap ${styles.hero}`}>
      <h1 className={styles.heading}>
        Track your coding agent fleet
        <br /> from your desktop.
      </h1>
      <p className={styles.sub}>
        A small Mac and Windows pill that tracks every issue from queued to
        merged —
        <br /> what your agents are coding, which checks failed, and what is
        waiting on you.
      </p>
      <div className={styles.actions}>
        <Actions />
        <a
          href={SPONSOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.sponsor}
        >
          Sponsor
        </a>
      </div>
      <p className={styles.meta}>Free &amp; open source</p>
      <MacNote className={styles.note} />
    </section>
  );
}
