import { expect, test } from "vitest";
import { stateFromQuery } from "@/lib/stage-state";

test.each([
  ["", { scene: "needs", open: true }],
  ["?view=pill", { scene: "needs", open: false }],
  ["?scene=needs", { scene: "needs", open: true }],
  ["?scene=coding", { scene: "coding", open: true }],
  ["?scene=review", { scene: "review", open: true }],
  ["?scene=merged", { scene: "merged", open: true }],
  ["?view=pill&scene=coding", { scene: "coding", open: false }],
])("the query %j selects the matching state", (search, state) => {
  expect(stateFromQuery(search)).toEqual(state);
});

test.each([
  "?view=lock",
  "?view=",
  "?scene=asleep",
  "?scene=done",
  "?scene=",
  "?scene=Coding",
  "?scene=toString",
  "?view=lock&scene=done",
  "?theme=light",
])("the unknown query %j is ignored", (search) => {
  expect(stateFromQuery(search)).toEqual({ scene: "needs", open: true });
});

test("an unknown value does not cancel a known one", () => {
  expect(stateFromQuery("?view=pill&scene=asleep")).toEqual({
    scene: "needs",
    open: false,
  });
  expect(stateFromQuery("?view=lock&scene=coding")).toEqual({
    scene: "coding",
    open: true,
  });
});
