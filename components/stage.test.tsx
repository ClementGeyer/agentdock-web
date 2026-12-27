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

/** The buttons of a toolbar group, as [accessible name, aria-pressed]. */
const controls = (group: "Dock state" | "Dock view") =>
  within(
    within(
      screen.getByRole("group", { name: "Interactive preview controls" }),
    ).getByRole("group", { name: group }),
  )
    .getAllByRole("button")
    .map((control) => [
      control.getAttribute("aria-label") ?? control.textContent,
      control.getAttribute("aria-pressed"),
    ]);

/** Checks the view, and that only what is visible can be used or focused. */
function expectView(view: "panel" | "pill") {
  const open = view === "panel";
  expect(dock().hasAttribute("data-open")).toBe(open);
  expect(panel().hasAttribute("inert")).toBe(!open);
  expect(pill().hasAttribute("inert")).toBe(open);
  // jsdom has no layout, so the two desktop buttons and the mobile one, which
  // CSS never shows together, are all there.
  expect(controls("Dock view")).toEqual([
    ["Expanded", String(open)],
    ["Pill", String(!open)],
    [open ? "Show pill" : "Show panel", null],
  ]);
}

/** Checks the scene of the dock and the pressed button of the toolbar. */
function expectScene(scene: "needs" | "coding" | "review" | "merged") {
  expect(dock().getAttribute("data-scene")).toBe(scene);
  expect(controls("Dock state")).toEqual([
    ["Needs you", String(scene === "needs")],
    ["Coding", String(scene === "coding")],
    ["In review", String(scene === "review")],
    ["Merged", String(scene === "merged")],
  ]);
}

test("the page loads on the Needs you scene with the panel open", () => {
  load();
  expectView("panel");
  expectScene("needs");
});

test("the preview toolbar comes before the desktop", () => {
  load();
  const toolbar = screen.getByRole("group", {
    name: "Interactive preview controls",
  });
  expect(toolbar.textContent).toMatch(/^Interactive preview/);
  expect(
    toolbar.compareDocumentPosition(dock()) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});

test("the In review button is labelled Review on mobile", () => {
  load();
  expect(
    [...button("In review").querySelectorAll("span")]
      .map((span) => span.textContent)
      .filter(Boolean),
  ).toEqual(["In review", "Review"]);
});

test.each(["needs", "coding", "review", "merged"] as const)(
  "the query string selects the view and the %s scene",
  (scene) => {
    load(`?view=pill&scene=${scene}`);
    expectView("pill");
    expectScene(scene);
  },
);

test.each(["?scene=asleep", "?view=lock&scene=done"])(
  "the query %j keeps the default view and scene",
  (search) => {
    load(search);
    expectView("panel");
    expectScene("needs");
  },
);

// What each scene shows: the counts of the pill and of the panel header, then
// the text of the two repo blocks, as [band, row].
const scenes = [
  {
    scene: "needs",
    name: "Needs you",
    counts: "111",
    agentdock: ["12m ago", "Fix OAuth callback redirect12mChecks failed#48"],
    revlog: [
      "6m ago",
      "Streamline 2-screen Overview6m 12sCoding · Wire channel tableClaude Opus 5.6 · xhigh3/5#19",
    ],
  },
  {
    scene: "coding",
    name: "Coding",
    counts: "21",
    agentdock: [
      "4m ago",
      "Redesign V1 Settings panel4m 23sCoding · Build 4-corner position widgetClaude Opus 5.6 · xhigh3/5#57",
    ],
    revlog: [
      "2m ago",
      "Add 30-day revenue sparkline2m 41sCoding · Reconcile daily totalsCodex2/4#22",
    ],
  },
  {
    scene: "review",
    name: "In review",
    counts: "21",
    agentdock: [
      "3m ago",
      "Add GitHub Releases auto-updater3mIn review · CI checks running4/5PR #56",
    ],
    revlog: [
      "9m ago",
      "Ship 1-click action logger9mIn review · Awaiting review4/5PR #21",
    ],
  },
  {
    scene: "merged",
    name: "Merged",
    counts: "3",
    agentdock: [
      "12m ago",
      "Soften collapsed pill outline12mPR #52 Merged into main",
    ],
    revlog: [
      "28m ago",
      "Deep-black silver theme tokens28mPR #18 Merged into main",
    ],
  },
] as const;

test.each(scenes)(
  "the $name button shows its scene in the pill and the panel",
  ({ scene, name, counts, agentdock, revlog }) => {
    // Starts on another scene, so the click always changes something.
    load(scene === "needs" ? "?scene=merged" : "");
    fireEvent.click(button(name));
    expectScene(scene);
    expectView("panel");

    const [header, body] = panel().children;
    expect([pill().textContent, header.textContent]).toEqual([counts, counts]);
    // Each repo is its band, with the name then the time, and one row.
    expect(
      [...body.children].map((repo) =>
        [...repo.children].map((part) => part.textContent),
      ),
    ).toEqual([
      [`agentdock${agentdock[0]}`, agentdock[1]],
      [`revlog${revlog[0]}`, revlog[1]],
    ]);
  },
);

test("the scene buttons leave the pill collapsed", () => {
  load("?view=pill");
  for (const { scene, name } of scenes) {
    fireEvent.click(button(name));
    expectScene(scene);
    expectView("pill");
  }
});

test("Expanded and Pill select the view and keep the scene", () => {
  load("?scene=review");
  fireEvent.click(button("Pill"));
  expectView("pill");
  // Unlike the mobile button, they select a view, so a second click is a no-op.
  fireEvent.click(button("Pill"));
  expectView("pill");
  fireEvent.click(button("Expanded"));
  expectView("panel");
  expectScene("review");
});

test("the mobile view button toggles between the panel and the pill", () => {
  load("?scene=merged");
  fireEvent.click(button("Show pill"));
  expectView("pill");
  fireEvent.click(button("Show panel"));
  expectView("panel");
  expectScene("merged");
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
