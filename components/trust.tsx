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
            agentdock reads GitHub through the <code>gh</code> login already on
            your machine. There is no GitHub App, no cloud relay, and no account
            of its own.{" "}
            <strong>
              agentdock only sends read queries, and the token stays in the Rust
              process.
            </strong>
          </p>
          <p>
            It is free and MIT licensed, so you can read the source or build it
            yourself.
          </p>
          <p>
            The V1 Windows installer is unsigned, so Windows SmartScreen may ask
            once on first run.
          </p>
        </div>
      </div>
    </section>
  );
}
