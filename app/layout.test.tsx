import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import RootLayout, { metadata, viewport } from "@/app/layout";
import Home from "@/app/page";

// `next/font/google` only exists inside the Next.js compiler.
vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "" }),
  Geist_Mono: () => ({ variable: "" }),
  Inter: () => ({ variable: "" }),
}));

const sendBeacon = vi.fn<(url: string, body: string) => boolean>(() => true);

beforeEach(() => {
  // jsdom does not have it.
  Object.assign(navigator, { sendBeacon });
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  sendBeacon.mockClear();
});

/** The three links to GitHub Sponsors: hero, Support / Tip section, footer. */
function sponsorLinks() {
  const links = screen.getAllByRole("link", { name: /^(Sponsor|Leave a tip)$/ });
  expect(links.map((link) => link.textContent)).toEqual([
    "Sponsor",
    "Leave a tip",
    "Sponsor",
  ]);
  return links;
}

/** Loads the whole page with these values of the two revlog variables. */
function load(endpoint?: string, productId?: string) {
  vi.stubEnv("NEXT_PUBLIC_REVLOG_ENDPOINT", endpoint);
  vi.stubEnv("NEXT_PUBLIC_REVLOG_PRODUCT_ID", productId);
  render(
    <RootLayout>
      <Home />
    </RootLayout>,
    { container: document },
  );
}

test("the page metadata matches the copy approved in docs/DESIGN.md", () => {
  expect(metadata.title).toBe(
    "agentdock — Track your coding agent fleet from your desktop.",
  );
  expect(metadata.description).toBe(
    "A small Windows pill that follows every issue from queued to merged.",
  );
  expect(viewport.colorScheme).toBe("dark");
});

test("the page is canonical on getagentdock.app", () => {
  expect(String(metadata.metadataBase)).toBe("https://getagentdock.app/");
  expect(metadata.alternates?.canonical).toBe("/");
  expect(metadata.openGraph).toEqual({
    type: "website",
    url: "https://getagentdock.app",
  });
});

test.each([
  ["neither variable", undefined, undefined],
  ["no endpoint", undefined, "agentdock"],
  ["no product id", "https://revlog.example", undefined],
  ["a disallowed endpoint", "http://revlog.example", "agentdock"],
])("nothing is tracked with %s", (_, endpoint, productId) => {
  const consoleError = vi.spyOn(console, "error");
  load(endpoint, productId);
  for (const link of sponsorLinks()) fireEvent.click(link);

  expect(document.querySelector("script")).toBeNull();
  expect(sendBeacon).not.toHaveBeenCalled();
  expect(consoleError).not.toHaveBeenCalled();
});

// `next/script` runs a script once per id, so only one test can load it.
test("the visit and the download and Sponsors clicks are tracked", () => {
  load("https://revlog.example", "agentdock");
  expect(document.querySelector("script#revlog")?.textContent).toContain(
    'const productId = "agentdock";',
  );

  /** The events sent since the last call. */
  const newEvents = () =>
    sendBeacon.mock.calls.splice(0).map(([url, body]) => {
      expect(url).toBe("https://revlog.example/api/track");
      return JSON.parse(body);
    });

  const [visit, ...others] = newEvents();
  expect(visit).toMatchObject({ type: "visit", productId: "agentdock" });
  expect(others).toEqual([]);

  const { productId, visitorId } = visit;
  // `fireEvent` returns false if the click was prevented.
  const downloads = screen.getAllByRole("link", {
    name: "Download for Windows",
  });
  expect(downloads).toHaveLength(2);
  for (const link of downloads) {
    // The icon is inside the link, and a click can land on it.
    expect(fireEvent.click(link.querySelector("path")!)).toBe(true);
    expect(newEvents()).toEqual([{ type: "download", productId, visitorId }]);
  }

  for (const link of sponsorLinks()) {
    // Leave a tip has an icon too.
    expect(fireEvent.click(link.querySelector("path") ?? link)).toBe(true);
    expect(newEvents()).toEqual([
      { type: "sponsor_click", productId, visitorId },
    ]);
  }

  // Not tracked: the source links and the small Download link of the nav.
  for (const link of screen.getAllByRole("link", {
    name: /GitHub|^Download$/,
  })) {
    fireEvent.click(link);
  }
  expect(newEvents()).toEqual([]);
});
