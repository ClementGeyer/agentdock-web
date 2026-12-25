import type { ComponentType } from "react";
import type { Scene } from "@/lib/stage-state";
import {
  AsleepIcon,
  DoneIcon,
  NeedsInputIcon,
  WorkingIcon,
} from "./status-icons";

type Count = { Icon: ComponentType; label: string };

const SmallMoon = () => <AsleepIcon size={14} />;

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
  asleep: [{ Icon: SmallMoon, label: "3 asleep" }],
};
