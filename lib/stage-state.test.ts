import { expect, test } from "vitest";
import { stateFromQuery } from "@/lib/stage-state";

const opened = { open: true, pinned: true };
const closed = { open: false, pinned: false };

test.each([
  ["", { scene: "needs", ...opened }],
  ["?view=pill", { scene: "needs", ...closed }],
  ["?scene=needs", { scene: "needs", ...opened }],
  ["?scene=coding", { scene: "coding", ...opened }],
  ["?scene=asleep", { scene: "asleep", ...opened }],
  ["?view=pill&scene=asleep", { scene: "asleep", ...closed }],
])("the query %j selects the matching state", (search, state) => {
  expect(stateFromQuery(search)).toEqual(state);
});

test.each([
  "?view=lock",
  "?view=",
  "?scene=done",
  "?scene=",
  "?scene=Coding",
  "?scene=toString",
  "?view=lock&scene=done",
  "?theme=light",
])("the unknown query %j is ignored", (search) => {
  expect(stateFromQuery(search)).toEqual({ scene: "needs", ...opened });
});

test("an unknown value does not cancel a known one", () => {
  expect(stateFromQuery("?view=pill&scene=done")).toEqual({
    scene: "needs",
    ...closed,
  });
  expect(stateFromQuery("?view=lock&scene=coding")).toEqual({
    scene: "coding",
    ...opened,
  });
});
