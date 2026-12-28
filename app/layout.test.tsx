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

// `next/script` adds a script once per URL, so only one test can check it.
// jsdom does not download it: no visit is sent.
test("the only script of the page is the standard Revlog snippet", () => {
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
  expect(consoleError).not.toHaveBeenCalled();
});
