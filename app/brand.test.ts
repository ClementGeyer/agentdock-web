import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

/** Reads the size and the color type from the header of a PNG. */
function readPng(file: Buffer) {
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

test("favicon.ico holds the logo at 16, 32 and 48 px", () => {
  const file = readFileSync("app/favicon.ico");
  expect([...file.subarray(0, 4)]).toEqual([0, 0, 1, 0]);

  const images = Array.from({ length: file.readUInt16LE(4) }, (_, index) => {
    const entry = 6 + 16 * index;
    const size = file.readUInt32LE(entry + 8);
    const offset = file.readUInt32LE(entry + 12);
    const png = readPng(file.subarray(offset, offset + size));
    // The directory must announce the real size of the image.
    expect([file[entry], file[entry + 1]]).toEqual([png.width, png.height]);
    return png;
  });
  expect(images).toEqual(
    [16, 32, 48].map((size) => ({ width: size, height: size, colorType: 6 })),
  );
});

test("the Apple touch icon is 180×180 and opaque", () => {
  expect(readPng(readFileSync("app/apple-icon.png"))).toEqual({
    width: 180,
    height: 180,
    colorType: 2,
  });
});

test("the social image is 1200×630 and its alt text is the page title", () => {
  expect(readPng(readFileSync("app/opengraph-image.png"))).toMatchObject({
    width: 1200,
    height: 630,
  });
  expect(readFileSync("app/opengraph-image.alt.txt", "utf8")).toBe(
    "agentdock — Track your coding agent fleet from your desktop.",
  );
});
