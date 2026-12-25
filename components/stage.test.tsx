import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { Stage } from "@/components/stage";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

/** Loads the page the way a browser does: static HTML, then hydration. */
function load(search = "") {
  window.history.replaceState(null, "", `/${search}`);
  const container = document.createElement("div");
  container.innerHTML = renderToString(<Stage />);
  document.body.append(container);
  render(<Stage />, { container, hydrate: true });
}

const button = (name: string) => screen.getByRole("button", { name });
const pill = () => button("Open AgentDock");
const panel = () => screen.getByRole("dialog", { name: "AgentDock panel" });
const dock = () => panel().parentElement!;

/** The capsule's buttons, as [label, aria-pressed]. */
const capsule = () =>
  within(screen.getByRole("group", { name: "Preview controls" }))
    .getAllByRole("button")
    .map((control) => [
      control.textContent,
      control.getAttribute("aria-pressed"),
    ]);

/** Checks the view, and that only what is visible can be used or focused. */
function expectView(view: "panel" | "pill") {
  const open = view === "panel";
  expect(dock().hasAttribute("data-open")).toBe(open);
  expect(panel().hasAttribute("inert")).toBe(!open);
  expect(pill().hasAttribute("inert")).toBe(open);
  expect(capsule().at(-1)).toEqual([open ? "Show pill" : "Show panel", null]);
}

/** Checks the scene of the dock and the pressed button of the capsule. */
function expectScene(scene: "needs" | "coding") {
  expect(dock().getAttribute("data-scene")).toBe(scene);
  expect(capsule().slice(0, -1)).toEqual([
    ["Needs you", String(scene === "needs")],
    ["Coding", String(scene === "coding")],
  ]);
}

test("the page loads on the Needs you scene with the panel open", () => {
  load();
  expectView("panel");
  expectScene("needs");
});

test("the scene buttons of the capsule are a group of their own", () => {
  load();
  expect(
    within(screen.getByRole("group", { name: "Dock state" }))
      .getAllByRole("button")
      .map((control) => control.textContent),
  ).toEqual(["Needs you", "Coding"]);
});

test("the query string selects the view and the scene", () => {
  load("?view=pill&scene=coding");
  expectView("pill");
  expectScene("coding");
});

test.each(["?scene=asleep", "?view=lock&scene=done"])(
  "the query %j keeps the default view and scene",
  (search) => {
    load(search);
    expectView("panel");
    expectScene("needs");
  },
);

test("the scene buttons change the pill and the panel, not the view", () => {
  load("?view=pill");
  const header = () => panel().firstElementChild!.textContent;
  const text = () => panel().textContent;

  expect([pill().textContent, header()]).toEqual(["111", "111"]);
  expect(text()).toContain("Checks failed#48");
  expect(text()).toContain("Coding · Read the docs and update status icons");
  expect(text()).toContain("Claude Opus 5.6 · xhigh3/7#45");
  expect(text()).not.toContain("#46");
  expect(text()).toContain("1 more task in queue");

  fireEvent.click(button("Coding"));
  expect([pill().textContent, header()]).toEqual(["21", "21"]);
  expect(text()).not.toContain("Checks failed");
  expect(text()).toContain("#45");
  expect(text()).toContain("Claude Sonnet 5.6 · high1/4#46");
  expect(text()).toContain("1 more task in queue");
  expectView("pill");
  expectScene("coding");

  fireEvent.click(button("Show panel"));
  fireEvent.click(button("Needs you"));
  expect(text()).toContain("Checks failed#48");
  expectView("panel");
  expectScene("needs");
});

test("the view button toggles between the panel and the pill", () => {
  load("?scene=coding");
  fireEvent.click(button("Show pill"));
  expectView("pill");
  fireEvent.click(button("Show panel"));
  expectView("panel");
  expectScene("coding");
});

test("the panel header only has Pin and Settings", () => {
  load();
  expect(
    within(panel())
      .getAllByRole("button")
      .map((control) => control.getAttribute("aria-label")),
  ).toEqual(["Unpin", "Settings"]);
  expect(button("Unpin").getAttribute("aria-pressed")).toBe("true");
});

test("clicking the pill opens the panel, and clicking the panel closes it", () => {
  load("?view=pill");
  fireEvent.click(pill());
  expectView("panel");
  // The pill is hidden now, so focus has to follow.
  expect(document.activeElement).toBe(button("Unpin"));

  fireEvent.click(within(panel()).getByText("Fix OAuth callback redirect"));
  expectView("pill");
  expect(document.activeElement).toBe(pill());
});

test("Unpin closes the panel, and Settings does nothing", () => {
  load();
  fireEvent.click(button("Settings"));
  expectView("panel");
  fireEvent.click(button("Unpin"));
  expectView("pill");
});

// It would put the panel under the pointer, and the click would close it.
test("hovering the pill does not open the panel, even after a while", () => {
  vi.useFakeTimers();
  load("?view=pill");
  fireEvent.pointerEnter(pill());
  act(() => vi.advanceTimersByTime(1000));
  expectView("pill");
});
