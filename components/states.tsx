import {
  AsleepIcon,
  DoneIcon,
  NeedsInputIcon,
  WorkingIcon,
} from "./status-icons";
import styles from "./states.module.css";

const states = [
  {
    Icon: NeedsInputIcon,
    title: "Needs you",
    sentence: "Checks failed, or your agent is waiting on your answer.",
  },
  {
    Icon: WorkingIcon,
    title: "Working",
    sentence: "Your agent is coding. Open the panel to see the current step.",
  },
  {
    Icon: DoneIcon,
    title: "Done",
    sentence: "The pull request merged and the issue is closed.",
  },
  {
    Icon: AsleepIcon,
    title: "Asleep",
    sentence: "Nothing is queued or running, so the pill shrinks to a moon.",
  },
];

export function States() {
  return (
    <section aria-label="The four states" className={`wrap ${styles.states}`}>
      <div className={styles.row}>
        {states.map(({ Icon, title, sentence }) => (
          <div key={title} className={styles.state}>
            <Icon />
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.sentence}>{sentence}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
