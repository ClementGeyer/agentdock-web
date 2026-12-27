import type { ReactNode } from "react";

/** The part of the 16×16 grid to show: x, y, width and height. */
type Crop = [number, number, number, number];

function StatusIcon({
  crop = [0, 0, 16, 16],
  children,
}: {
  crop?: Crop;
  children: ReactNode;
}) {
  const [, , width, height] = crop;
  return (
    <svg
      width={width}
      height={height}
      viewBox={crop.join(" ")}
      fill="none"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** 16×16 by default. Cropped, it is the 12×12 mark of the preview toolbar. */
export function NeedsInputIcon({ cropped }: { cropped?: boolean }) {
  return (
    <StatusIcon crop={cropped ? [2, 2, 12, 12] : undefined}>
      <path
        d="M8 3.4 12.6 8 8 12.6 3.4 8Z"
        fill="#F87171"
        fillOpacity="0.12"
        stroke="#F87171"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M8 5.75v2.15"
        stroke="#F87171"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="8" cy="9.75" r="0.7" fill="#F87171" />
    </StatusIcon>
  );
}

/** 16×16 by default. Cropped, it is the 13×11 mark of the preview toolbar. */
export function WorkingIcon({ cropped }: { cropped?: boolean }) {
  return (
    <StatusIcon crop={cropped ? [2, 2.5, 13, 11] : undefined}>
      <path d="M2.5 11.5 5 4.5h2.2L4.7 11.5Z" fill="#D0D7E3" />
      <path d="M6.9 11.5 9.4 4.5h2.2l-2.5 7Z" fill="#FBBF24" />
      <path
        d="M11.3 11.5 13.8 4.5H16l-2.5 7Z"
        fill="#FBBF24"
        transform="translate(-1.2 0)"
      />
    </StatusIcon>
  );
}

/** 16×16 by default. Cropped, it is the 13×13 mark of the preview toolbar. */
export function InReviewIcon({ cropped }: { cropped?: boolean }) {
  return (
    <StatusIcon crop={cropped ? [1.5, 1.5, 13, 13] : undefined}>
      <circle
        cx="8"
        cy="8"
        r="5.6"
        fill="#60A5FA"
        fillOpacity="0.12"
        stroke="#60A5FA"
        strokeWidth="1.4"
      />
      <path
        d="M5.6 8.2 7.3 9.9 10.5 6.3"
        stroke="#60A5FA"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </StatusIcon>
  );
}

/** 16×16 by default. Cropped, it is the 12×12 mark of the preview toolbar. */
export function DoneIcon({ cropped }: { cropped?: boolean }) {
  return (
    <StatusIcon crop={cropped ? [2, 2, 12, 12] : undefined}>
      <circle cx="8" cy="8" r="5.5" fill="#9BE8BC" fillOpacity="0.14" />
      <circle cx="8" cy="8" r="2.75" fill="#9BE8BC" />
    </StatusIcon>
  );
}

export function AsleepIcon() {
  return (
    <StatusIcon>
      <path
        d="M7.65 2.80A5.70 5.70 0 1 0 13.19 8.84A4.20 4.20 0 0 1 7.65 2.80Z"
        fill="#D0D7E3"
      />
    </StatusIcon>
  );
}
