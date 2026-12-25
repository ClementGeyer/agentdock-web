export const SCENES = ["needs", "coding", "asleep"] as const;
export type Scene = (typeof SCENES)[number];

export type StageState = {
  scene: Scene;
  /** The panel is shown instead of the pill. */
  open: boolean;
  /** The panel stays open when the pointer leaves it. */
  pinned: boolean;
};

/**
 * The state the stage loads in for a query string such as
 * `?view=pill&scene=coding`. Unknown values are ignored.
 */
export function stateFromQuery(search: string): StageState {
  const params = new URLSearchParams(search);
  const open = params.get("view") !== "pill";
  return {
    scene: SCENES.find((scene) => scene === params.get("scene")) ?? "needs",
    open,
    pinned: open,
  };
}
