import { Actions } from "./actions";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={`wrap ${styles.hero}`}>
      <h1 className={styles.heading}>
        See which agent needs you,
        <br /> without opening GitHub.
      </h1>
      <p className={styles.sub}>
        A small Windows pill that follows every issue from queued to merged:
        <br /> what Claude is coding, which checks failed, and what is waiting
        on you.
        <br /> It reads GitHub through the <code>gh</code> login you already
        have.
      </p>
      <Actions />
      <p className={styles.meta}>
        Windows · Free &amp; MIT · Requires <code>gh</code>
      </p>
    </section>
  );
}
