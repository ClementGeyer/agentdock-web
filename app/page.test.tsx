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
    ["Sponsor", "https://github.com/sponsors/ClementGeyer"],
  ]);
});

test("the nav brand shows the logo, hidden from assistive tech", () => {
  // The logo must not add to the name of the link.
  const brand = screen.getByRole("link", { name: "agentdock" });
  const logo = brand.querySelector("img");
  expect(logo?.getAttribute("src")).toBe("/agentdock-mark.svg");
  expect(logo?.getAttribute("alt")).toBe("");
  expect(logo?.getAttribute("aria-hidden")).toBe("true");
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
    "Free & open source",
    "Checks failed, or Claude is waiting on your answer.",
    "Claude is coding. Open the panel to see the current step.",
    "The pull request merged and the issue is closed.",
    "Nothing is queued or running, so the pill shrinks to a moon.",
    "agentdock watches your GitHub repos for AI coding agents (Claude, Codex, Copilot, Cursor, Devin, Jules, Grok) so you can see what is working, in review, or queued at a glance.",
    "It sits quietly as a small pill in the corner of your screen, expands when you want details, and only notifies you when something merges, fails, or needs you.",
    "It uses your existing GitHub login, only reads your repo status, and keeps everything local on your PC — no separate account and no cloud server.",
  ]);
});

test("the trust block emphasizes that the app only reads and stays local", () => {
  expect(
    screen.getByText(
      "only reads your repo status, and keeps everything local on your PC",
    ).tagName,
  ).toBe("STRONG");
});

test("the page has no license or installer jargon and no banned claim", () => {
  const text = document.body.textContent;
  expect(text).not.toMatch(/MIT/);
  expect(text).not.toMatch(/licen[sc]e/i);
  expect(text).not.toMatch(/unsigned|SmartScreen|security prompt/i);
  expect(text).not.toMatch(/read-only token/i);
  expect(text).not.toMatch(/auto-?\s?update/i);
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
