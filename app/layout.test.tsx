import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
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

const footerSponsor = () =>
  within(screen.getByRole("contentinfo")).getByRole("link", {
    name: "Sponsor",
  });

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

test.each([
  ["neither variable", undefined, undefined],
  ["no endpoint", undefined, "agentdock"],
  ["no product id", "https://revlog.example", undefined],
  ["a disallowed endpoint", "http://revlog.example", "agentdock"],
])("nothing is tracked with %s", (_, endpoint, productId) => {
  const consoleError = vi.spyOn(console, "error");
  load(endpoint, productId);
  fireEvent.click(footerSponsor());

  expect(document.querySelector("script")).toBeNull();
  expect(sendBeacon).not.toHaveBeenCalled();
  expect(consoleError).not.toHaveBeenCalled();
});

// `next/script` runs a script once per id, so only one test can load it.
test("the visit and the download and footer Sponsor clicks are tracked", () => {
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

  expect(fireEvent.click(footerSponsor())).toBe(true);
  expect(newEvents()).toEqual([
    { type: "sponsor_click", productId, visitorId },
  ]);

  // Not tracked: the source links, the small Download link of the nav, and the
  // two links to GitHub Sponsors above the footer.
  const main = within(screen.getByRole("main"));
  for (const link of [
    ...screen.getAllByRole("link", { name: /GitHub|^Download$/ }),
    main.getByRole("link", { name: "Sponsor" }),
    main.getByRole("link", { name: "Leave a tip" }),
  ]) {
    fireEvent.click(link);
  }
  expect(newEvents()).toEqual([]);
});
