import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import Home from "@/app/page";

const DOWNLOAD = "https://github.com/ClementGeyer/agentdock/releases/latest";
const GITHUB = "https://github.com/ClementGeyer/agentdock";
const SPONSOR = "https://github.com/sponsors/ClementGeyer";
const X = "https://x.com/clem_cc0";
const FEEDBACK_EMAIL =
  "mailto:cge.devpro@gmail.com?subject=AgentDock%20feedback";
const MAC_NOTE =
  "macOS: the app isn't notarized yet. On first launch, allow it once in System Settings → Privacy & Security → Open Anyway.";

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

  // The hero and the closing CTA share the same three actions.
  const actions = [
    ["Download for Mac", DOWNLOAD],
    ["Download for Windows", DOWNLOAD],
    ["View on GitHub →", GITHUB],
  ];
  expect(linksIn(screen.getByRole("main"))).toEqual([
    ...actions,
    ["Sponsor", SPONSOR], // Only in the hero.
    ...actions,
    ["Leave a tip", SPONSOR],
    ["Email me", FEEDBACK_EMAIL],
    ["X", X],
  ]);

  expect(linksIn(screen.getByRole("contentinfo"))).toEqual([
    ["Built by Clément Geyer (@clem_cc0)", X],
    ["GitHub", GITHUB],
    ["Sponsor", SPONSOR],
    ["Feedback", FEEDBACK_EMAIL],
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

test("the links to GitHub Sponsors open a new tab that cannot reach this one", () => {
  // In order: the hero, the Support / Tip section and the footer.
  const links = screen.getAllByRole("link", { name: /^(Sponsor|Leave a tip)$/ });
  expect(
    links.map((link) => [
      link.textContent,
      link.getAttribute("href"),
      link.getAttribute("target"),
      link.getAttribute("rel"),
    ]),
  ).toEqual([
    ["Sponsor", SPONSOR, "_blank", "noopener noreferrer"],
    ["Leave a tip", SPONSOR, "_blank", "noopener noreferrer"],
    ["Sponsor", SPONSOR, "_blank", "noopener noreferrer"],
  ]);
});

test("the footer credit opens X in a new tab that cannot reach this one", () => {
  const credit = screen.getByRole("link", {
    name: "Built by Clément Geyer (@clem_cc0)",
  });
  expect(credit.getAttribute("target")).toBe("_blank");
  expect(credit.getAttribute("rel")).toBe("noopener noreferrer");
});

test("the Support / Tip section takes feedback by email or on X", () => {
  const support = within(screen.getByRole("main").lastElementChild as HTMLElement);
  const email = support.getByRole("link", { name: "Email me" });
  expect(email.getAttribute("href")).toBe(FEEDBACK_EMAIL);
  expect(email.hasAttribute("target")).toBe(false);

  const x = support.getByRole("link", { name: "X" });
  expect(x.getAttribute("href")).toBe(X);
  expect(x.getAttribute("target")).toBe("_blank");
  expect(x.getAttribute("rel")).toBe("noopener noreferrer");
});

test("the footer takes feedback by email and links to X only once", () => {
  const footer = screen.getByRole("contentinfo");
  const feedback = within(footer).getByRole("link", { name: "Feedback" });
  expect(feedback.getAttribute("href")).toBe(FEEDBACK_EMAIL);
  expect(feedback.hasAttribute("target")).toBe(false);
  expect(linksIn(footer).filter(([, href]) => href === X)).toHaveLength(1);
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
    ["H2", "Tips are welcome, never expected."],
  ]);
});

test("the body copy is exact", () => {
  const paragraphs = [...document.querySelectorAll("p")];
  expect(paragraphs.map((p) => p.textContent)).toEqual([
    "A small Mac and Windows pill that tracks every issue from queued to merged — what your agents are coding, which checks failed, and what is waiting on you.",
    "Free & open source",
    MAC_NOTE,
    "Checks failed, or your agent is waiting on your answer.",
    "Your agent is coding. Open the panel to see the current step.",
    "The pull request merged and the issue is closed.",
    "Nothing is queued or running, so the pill shrinks to a moon.",
    "agentdock watches your GitHub repos for AI coding agents (Claude, Codex, Copilot, Cursor, Devin, Jules, Grok) so you can see what is working, in review, or queued at a glance.",
    "It sits quietly as a small pill in the corner of your screen, expands when you want details, and only notifies you when something merges, fails, or needs you.",
    "Runs locally. Read-only GitHub access. No account, no cloud.",
    MAC_NOTE,
    "agentdock is free, open source, and built solo. If you find it useful, you can leave a one-time tip on GitHub Sponsors to say thanks.",
    "Feedback? Email me or reach me on X.",
  ]);
});

test("the page has no license or installer jargon and no banned claim", () => {
  const text = document.body.textContent;
  expect(text).not.toMatch(/MIT/);
  expect(text).not.toMatch(/licen[sc]e/i);
  expect(text).not.toMatch(/unsigned|SmartScreen|security prompt/i);
  expect(text).not.toMatch(/read-only token/i);
  expect(text).not.toMatch(/auto-?\s?update/i);
  expect(text).not.toMatch(/\bRust\b|Tauri|WebView|\bgh\b/i);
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

test("the Support / Tip section sits between the closing CTA and the footer", () => {
  const main = screen.getByRole("main");
  const [closing, support] = [...main.children].slice(-2) as HTMLElement[];
  within(closing).getByRole("heading", { name: "Keep your agents in sight." });
  within(support).getByRole("heading", {
    name: "Tips are welcome, never expected.",
  });
  expect(main.nextElementSibling).toBe(screen.getByRole("contentinfo"));
});
