import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { Actions } from "@/components/actions";
import { Closing } from "@/components/closing";
import { Hero } from "@/components/hero";

const MAC =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Safari/605.1.15";
const WINDOWS =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0";
const LINUX =
  "Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0";
const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** Only Chromium has `userAgentData`, so by default there is none. */
function visitWith(userAgent: string, userAgentData?: { platform: string }) {
  vi.stubGlobal("navigator", { userAgent, userAgentData });
}

/** The download links in order, as [name, whether it is the primary one]. */
const downloads = () =>
  screen
    .getAllByRole("link", { name: /^Download for/ })
    .map((link) => [link.textContent, link.hasAttribute("data-primary")]);

const macPrimary = [
  ["Download for Mac", true],
  ["Download for Windows", false],
];
const windowsPrimary = [
  ["Download for Mac", false],
  ["Download for Windows", true],
];

test("both downloads go to the latest release, not to a versioned file", () => {
  render(<Actions />);
  for (const name of ["Download for Mac", "Download for Windows"]) {
    expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(
      "https://github.com/ClementGeyer/agentdock/releases/latest",
    );
  }
});

test.each([
  ["macOS", MAC, macPrimary],
  ["Windows", WINDOWS, windowsPrimary],
  ["Linux", LINUX, windowsPrimary],
  ["an iPhone", IPHONE, windowsPrimary],
])("the user agent of %s picks the primary download", (_, userAgent, expected) => {
  visitWith(userAgent);
  render(<Actions />);
  expect(downloads()).toEqual(expected);
});

test("`userAgentData` wins over the user agent, unless it is empty", () => {
  visitWith(WINDOWS, { platform: "macOS" });
  render(<Actions />);
  expect(downloads()).toEqual(macPrimary);
  cleanup();

  visitWith(MAC, { platform: "Windows" });
  render(<Actions />);
  expect(downloads()).toEqual(windowsPrimary);
  cleanup();

  visitWith(MAC, { platform: "" });
  render(<Actions />);
  expect(downloads()).toEqual(macPrimary);
});

test("the HTML is the same for everyone, and a Mac only changes the primary mark", () => {
  const consoleError = vi.spyOn(console, "error");
  visitWith(WINDOWS);
  const html = renderToString(<Actions />);
  visitWith(MAC);
  expect(renderToString(<Actions />)).toBe(html);

  const container = document.createElement("div");
  container.innerHTML = html;
  document.body.append(container);
  expect(downloads()).toEqual(windowsPrimary);

  render(<Actions />, { container, hydrate: true });
  expect(downloads()).toEqual(macPrimary);
  const withoutMark = (markup: string) => markup.replaceAll(' data-primary=""', "");
  expect(withoutMark(container.innerHTML)).toBe(withoutMark(html));
  expect(consoleError).not.toHaveBeenCalled();
});

test.each([
  ["hero", Hero],
  ["closing CTA", Closing],
])("the %s tells Mac users how to open the app", (_, Block) => {
  render(<Block />);
  screen.getByText(
    "macOS: the app isn't notarized yet. On first launch, allow it once in System Settings → Privacy & Security → Open Anyway.",
  );
});
