import { expect, test, vi } from "vitest";
import { metadata, viewport } from "@/app/layout";

// `next/font/google` only exists inside the Next.js compiler.
vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "" }),
  Geist_Mono: () => ({ variable: "" }),
  Inter: () => ({ variable: "" }),
  JetBrains_Mono: () => ({ variable: "" }),
}));

test("the page metadata matches the copy approved in docs/DESIGN.md", () => {
  expect(metadata.title).toBe(
    "agentdock — See which agent needs you, without opening GitHub.",
  );
  expect(metadata.description).toBe(
    "A small Windows pill that follows every issue from queued to merged.",
  );
  expect(viewport.colorScheme).toBe("dark");
});
