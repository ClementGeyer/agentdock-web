import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { metadata } from "@/app/layout";
import Home from "@/app/page";

test("the default route renders one main landmark with the page heading", () => {
  render(<Home />);

  const main = screen.getByRole("main");
  const headings = within(main).getAllByRole("heading", { level: 1 });
  expect(headings.map((heading) => heading.textContent)).toEqual(["agentdock"]);
});

test("the page metadata matches the copy approved in docs/DESIGN.md", () => {
  expect(metadata.title).toBe(
    "agentdock — See which agent needs you, without opening GitHub.",
  );
  expect(metadata.description).toBe(
    "A small Windows pill that follows every issue from queued to merged.",
  );
});
