import { render } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import RootLayout, { metadata, viewport } from "@/app/layout";
import Home from "@/app/page";

// `next/font/google` only exists inside the Next.js compiler.
vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "" }),
  Geist_Mono: () => ({ variable: "" }),
  Inter: () => ({ variable: "" }),
}));

// The real components find no route outside Next.js, and <SpeedInsights /> then
// does nothing. These stand-ins show that the layout renders both.
vi.mock("@vercel/analytics/next", () => ({
  Analytics: () => <i data-testid="analytics" />,
}));
vi.mock("@vercel/speed-insights/next", () => ({
  SpeedInsights: () => <i data-testid="speed-insights" />,
}));

test("the page metadata matches the copy approved in docs/DESIGN.md", () => {
  expect(metadata.title).toBe(
    "agentdock — Track your coding agent fleet from your desktop.",
  );
  expect(metadata.description).toBe(
    "A small desktop pill for Mac and Windows that follows every issue from queued to merged.",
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

// `next/script` adds a script once per URL, so only one test can check it.
// jsdom does not download it: no visit is sent.
test("the body loads the standard Revlog snippet, Vercel Analytics and Speed Insights", () => {
  const consoleError = vi.spyOn(console, "error");
  render(
    <RootLayout>
      <Home />
    </RootLayout>,
    { container: document },
  );

  const scripts = [...document.querySelectorAll("script")];
  expect(scripts.map((script) => [script.src, script.dataset.product])).toEqual(
    [["https://revlog-rho.vercel.app/t.js", "agentdock-f22d0d3e"]],
  );
  for (const id of ["analytics", "speed-insights"]) {
    expect(document.body.querySelectorAll(`[data-testid="${id}"]`)).toHaveLength(1);
  }
  expect(consoleError).not.toHaveBeenCalled();
});
