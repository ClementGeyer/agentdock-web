import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

/** Reads the size and the color type from the header of a PNG. */
function readPng(path: string) {
  const file = readFileSync(path);
  expect(file.toString("latin1", 1, 4)).toBe("PNG");
  return {
    width: file.readUInt32BE(16),
    height: file.readUInt32BE(20),
    // 2 is RGB. 6 is RGBA, which can be transparent.
    colorType: file.readUInt8(25),
  };
}

test.each(["app/icon.svg", "public/agentdock-mark.svg"])(
  "%s is an exact copy of the master logo",
  (path) => {
    expect(readFileSync(path, "utf8")).toBe(
      readFileSync("assets/brand/agentdock-favicon.svg", "utf8"),
    );
  },
);

test("the Apple touch icon is 180×180 and opaque", () => {
  expect(readPng("app/apple-icon.png")).toEqual({
    width: 180,
    height: 180,
    colorType: 2,
  });
});

test("the social image is 1200×630 and its alt text is the page title", () => {
  expect(readPng("app/opengraph-image.png")).toMatchObject({
    width: 1200,
    height: 630,
  });
  expect(readFileSync("app/opengraph-image.alt.txt", "utf8")).toBe(
    "agentdock — Track your coding agent fleet from your desktop.",
  );
});
