import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Stage } from "@/components/stage";

beforeEach(() => {
  vi.useFakeTimers();
});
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
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

/** The labels of the pressed controls: the current view, then the scene. */
const pressed = () =>
  within(screen.getByRole("group", { name: "Preview controls" }))
    .getAllByRole("button", { pressed: true })
    .map((control) => control.textContent);

/** Checks the view, and that only what is visible can be used or focused. */
function expectView(view: "Expanded panel" | "Collapsed pill") {
  const open = view === "Expanded panel";
  expect(pressed()[0]).toBe(view);
  expect(dock().hasAttribute("data-open")).toBe(open);
  expect(panel().hasAttribute("inert")).toBe(!open);
  expect(pill().hasAttribute("inert")).toBe(open);
}

test("the page loads on the Needs you scene with the panel open and pinned", () => {
  load();
  expectView("Expanded panel");
  expect(pressed()).toEqual(["Expanded panel", "Needs you"]);
  expect(button("Unpin").getAttribute("aria-pressed")).toBe("true");

  fireEvent.pointerEnter(dock());
  fireEvent.pointerLeave(dock());
  wait(1000);
  expectView("Expanded panel");
});

test("the query string selects the view and the scene", () => {
  load("?view=pill&scene=coding");
  expectView("Collapsed pill");
  expect(pressed()).toEqual(["Collapsed pill", "Coding"]);
});

test("unknown query values keep the default view and scene", () => {
  load("?view=lock&scene=done");
  expect(pressed()).toEqual(["Expanded panel", "Needs you"]);
});

test("the scene controls change the pill and the panel, not the view", () => {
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
  expectView("Collapsed pill");

  fireEvent.click(button("Expanded panel"));
  fireEvent.click(button("All asleep"));
  expect(pill().textContent).toBe("3 asleep");
  expect(text()).toBe("3 asleepagentdockportfolio_2026freelance-hub");
  expectView("Expanded panel");
  expect(pressed()).toEqual(["Expanded panel", "All asleep"]);
});

test("the panel header only has Pin and Settings", () => {
  load();
  expect(
    within(panel())
      .getAllByRole("button")
      .map((control) => control.getAttribute("aria-label")),
  ).toEqual(["Unpin", "Settings"]);
});

test("hovering the pill opens the panel after 60 ms, leaving closes it after 220 ms", () => {
  load("?view=pill");
  fireEvent.pointerEnter(pill());
  wait(59);
  expectView("Collapsed pill");
  wait(1);
  expectView("Expanded panel");
  expect(button("Pin").getAttribute("aria-pressed")).toBe("false");

  fireEvent.pointerLeave(dock());
  wait(219);
  expectView("Expanded panel");
  wait(1);
  expectView("Collapsed pill");
});

test("coming back to the dock cancels the pending close", () => {
  load("?view=pill");
  fireEvent.pointerEnter(pill());
  wait(60);
  fireEvent.pointerLeave(dock());
  wait(200);
  fireEvent.pointerEnter(dock());
  wait(1000);
  expectView("Expanded panel");
});

test("leaving the pill before 60 ms does not open the panel", () => {
  load("?view=pill");
  fireEvent.pointerEnter(pill());
  wait(30);
  fireEvent.pointerLeave(dock());
  wait(60);
  expectView("Collapsed pill");
});

test("a finger on the pill does not count as hovering", () => {
  load("?view=pill");
  fireEvent.pointerEnter(pill(), { pointerType: "touch" });
  wait(1000);
  expectView("Collapsed pill");
});

test("clicking the pill pins the panel, and Pin closes it", () => {
  load("?view=pill");
  fireEvent.click(pill());
  expectView("Expanded panel");
  // The pill is hidden now, so focus has to follow.
  expect(document.activeElement).toBe(button("Unpin"));
  fireEvent.pointerLeave(dock());
  wait(1000);
  expectView("Expanded panel");

  fireEvent.click(button("Unpin"));
  expectView("Collapsed pill");
  expect(document.activeElement).toBe(pill());
});

test("clicking the panel opened by hovering pins it", () => {
  load("?view=pill");
  fireEvent.pointerEnter(pill());
  wait(60);
  fireEvent.click(button("Pin"));
  fireEvent.pointerLeave(dock());
  wait(1000);
  expectView("Expanded panel");
  expect(button("Unpin").getAttribute("aria-pressed")).toBe("true");
});

test("the view controls pin and unpin", () => {
  load("?view=pill");
  fireEvent.click(button("Expanded panel"));
  expectView("Expanded panel");
  expect(button("Unpin")).toBeTruthy();
  fireEvent.click(button("Collapsed pill"));
  expectView("Collapsed pill");
  expect(button("Pin")).toBeTruthy();
});
