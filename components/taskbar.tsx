import styles from "./taskbar.module.css";

/** The Windows 11 taskbar. Purely decorative. */
export function Taskbar() {
  return (
    <div aria-hidden="true" className={styles.taskbar}>
      <div className={styles.apps}>
        <span className={styles.app}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <linearGradient
              id="taskbar-start"
              gradientUnits="userSpaceOnUse"
              x1="2"
              y1="2"
              x2="22"
              y2="22"
            >
              <stop stopColor="#7cc4f5" />
              <stop offset="1" stopColor="#2f7fe0" />
            </linearGradient>
            <g fill="url(#taskbar-start)">
              <rect x="2" y="2" width="9.2" height="9.2" rx="1" />
              <rect x="12.8" y="2" width="9.2" height="9.2" rx="1" />
              <rect x="2" y="12.8" width="9.2" height="9.2" rx="1" />
              <rect x="12.8" y="12.8" width="9.2" height="9.2" rx="1" />
            </g>
          </svg>
        </span>
        <span className={styles.app}>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#c9d2e0"
          >
            <circle cx="10.5" cy="10.5" r="6.6" strokeWidth="2" />
            <path
              d="M15.4 15.4 20.5 20.5"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className={`${styles.app} ${styles.running}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5v-10Z"
              fill="#e8b84a"
            />
            <path
              d="M3 10h18v7.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V10Z"
              fill="#f6cf6a"
            />
          </svg>
        </span>
        <span className={styles.app}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect
              x="2.5"
              y="4"
              width="19"
              height="16"
              rx="2.5"
              fill="#1b2230"
              stroke="#6f7c92"
              strokeWidth="1.2"
            />
            <path
              d="m6.5 9 3 3-3 3M11.5 15h5.5"
              stroke="#d7deea"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <div className={styles.tray}>
        <div className={styles.icons}>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m2.5 7.5 3.5-3.5 3.5 3.5" />
          </svg>
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          >
            <path d="M1.4 6.4a9.3 9.3 0 0 1 13.2 0M3.6 8.7a6.2 6.2 0 0 1 8.8 0M5.8 11a3.1 3.1 0 0 1 4.4 0" />
            <circle cx="8" cy="13.2" r="1" fill="currentColor" stroke="none" />
          </svg>
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 6.2h2.4L7.9 3.2v9.6L4.4 9.8H2ZM10.3 6.1a2.7 2.7 0 0 1 0 3.8M12.2 4.2a5.4 5.4 0 0 1 0 7.6" />
          </svg>
        </div>
        <div className={styles.clock}>
          <div>22:30</div>
          <div>25/12/2026</div>
        </div>
        <div className={styles.showDesktop} />
      </div>
    </div>
  );
}
