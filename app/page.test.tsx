import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import Home from "@/app/page";

const DOWNLOAD = "https://github.com/ClementGeyer/agentdock/releases/latest";
const GITHUB = "https://github.com/ClementGeyer/agentdock";

beforeEach(() => {
  render(<Home />);
});
afterEach(cleanup);

/** Every link in `root`, as [visible text, href]. */
function linksIn(root: HTMLElement) {
  return within(root)
    .getAllByRole("link")
    .map((link) => [link.textContent, link.getAttribute("href")]);
}

test("the nav, main and footer links go to the approved targets", () => {
  expect(linksIn(screen.getByRole("navigation", { name: "Primary" }))).toEqual([
    ["agentdock", "#"],
    ["GitHub", GITHUB],
    ["Download", DOWNLOAD],
  ]);

  // The hero and the closing CTA share the same two actions.
  const actions = [
    ["Download for Windows", DOWNLOAD],
    ["View on GitHub →", GITHUB],
  ];
  expect(linksIn(screen.getByRole("main"))).toEqual([...actions, ...actions]);

  expect(linksIn(screen.getByRole("contentinfo"))).toEqual([
    ["Built by Clément Geyer (@cge_dev)", "https://x.com/cge_dev"],
    ["clementgeyer.com", "https://clementgeyer.com"],
    ["GitHub", GITHUB],
    [
      "MIT License",
      "https://github.com/ClementGeyer/agentdock/blob/main/LICENSE",
    ],
    ["Sponsor", "https://github.com/sponsors/ClementGeyer"],
  ]);
});

test("the Sponsor link opens a new tab that cannot reach this one", () => {
  const sponsor = screen.getByRole("link", { name: "Sponsor" });
  expect(sponsor.getAttribute("target")).toBe("_blank");
  expect(sponsor.getAttribute("rel")).toBe("noopener noreferrer");
});

test("the headings are exact and in order", () => {
  const headings = screen.getAllByRole("heading");
  expect(headings.map((h) => [h.tagName, h.textContent])).toEqual([
    ["H1", "Track your coding agent fleet from your desktop."],
    ["H2", "Needs you"],
    ["H2", "Working"],
    ["H2", "Done"],
    ["H2", "Asleep"],
    ["H2", "Local by design. Open source."],
    ["H2", "Keep your agents in sight."],
  ]);
});

test("the body copy is exact", () => {
  const paragraphs = [...document.querySelectorAll("p")];
  expect(paragraphs.map((p) => p.textContent)).toEqual([
    "A small Windows pill that tracks every issue from queued to merged — what your agents are coding, which checks failed, and what is waiting on you.",
    "Free & open source · Connects in seconds",
    "Checks failed, or Claude is waiting on your answer.",
    "Claude is coding. Open the panel to see the current step.",
    "The pull request merged and the issue is closed.",
    "Nothing is queued or running, so the pill shrinks to a moon.",
    "agentdock reads GitHub through the gh login already on your machine. There is no GitHub App, no cloud relay, and no account of its own. agentdock only sends read queries, and the token stays in the Rust process.",
    "It is free and MIT licensed, so you can read the source or build it yourself.",
    "The V1 Windows installer is unsigned, so Windows SmartScreen may ask once on first run.",
  ]);
});

test("the trust block says what the app does with the token, in the approved words", () => {
  expect(
    screen.getByText(
      "agentdock only sends read queries, and the token stays in the Rust process.",
    ).tagName,
  ).toBe("STRONG");
  expect(document.body.textContent).not.toMatch(/read-only token/i);
  expect(document.body.textContent).not.toMatch(/auto-?\s?update/i);
});

test("the stage slot sits between the hero and the four states", () => {
  const sections = [...screen.getByRole("main").children];
  const stage = screen.getByRole("region", {
    name: "AgentDock on a Windows 11 desktop",
  });
  expect(sections.indexOf(stage)).toBe(1);
  expect(sections[2]).toBe(
    screen.getByRole("region", { name: "The four states" }),
  );
});
