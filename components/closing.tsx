import { Actions, MacNote } from "./actions";
import styles from "./closing.module.css";

export function Closing() {
  return (
    <section className={`wrap ${styles.closing}`}>
      <h2 className={styles.heading}>Keep your agents in sight.</h2>
      <Actions />
      <MacNote className={styles.note} />
    </section>
  );
}
