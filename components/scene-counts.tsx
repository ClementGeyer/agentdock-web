import type { ComponentType } from "react";
import type { Scene } from "@/lib/stage-state";
import {
  DoneIcon,
  InReviewIcon,
  NeedsInputIcon,
  WorkingIcon,
} from "./status-icons";

type Count = { Icon: ComponentType; label: string };

/** What the pill and the panel header show for each scene. */
export const sceneCounts: Record<Scene, Count[]> = {
  needs: [
    { Icon: NeedsInputIcon, label: "1" },
    { Icon: WorkingIcon, label: "1" },
    { Icon: DoneIcon, label: "1" },
  ],
  coding: [
    { Icon: WorkingIcon, label: "2" },
    { Icon: DoneIcon, label: "1" },
  ],
  review: [
    { Icon: InReviewIcon, label: "2" },
    { Icon: DoneIcon, label: "1" },
  ],
  merged: [{ Icon: DoneIcon, label: "3" }],
};
