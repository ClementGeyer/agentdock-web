import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { revlogScript } from "@/lib/revlog";

const sendBeacon = vi.fn<(url: string, body: string) => boolean>();
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  sendBeacon.mockReturnValue(true);
  vi.stubGlobal("navigator", { sendBeacon });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.resetAllMocks();
  localStorage.clear();
});

/**
 * Runs the script as if the page just loaded. It runs in the global scope of
 * the test, not in a script tag, so that it sees the stubs.
 */
function visit({ search = "", productId = "agentdock" } = {}) {
  window.history.replaceState(null, "", `/${search}`);
  new Function(revlogScript("https://revlog.example", productId)!)();
}

const beacons = () => sendBeacon.mock.calls.map(([, body]) => JSON.parse(body));

test.each([
  ["no endpoint", undefined, "agentdock"],
  ["an empty endpoint", "", "agentdock"],
  ["no product id", "https://revlog.example", undefined],
  ["an empty product id", "https://revlog.example", ""],
])("there is no script with %s", (_, endpoint, productId) => {
  expect(revlogScript(endpoint, productId)).toBeNull();
});

test.each([
  "http://revlog.example",
  "http://localhost.revlog.example",
  "http://localhost@revlog.example",
  "http://192.168.1.10:3000",
  "ftp://localhost",
  "javascript:alert(1)",
  "//revlog.example",
  "revlog.example",
])("there is no script for the endpoint %s", (endpoint) => {
  expect(revlogScript(endpoint, "agentdock")).toBeNull();
});

test.each([
  ["https://revlog.example", "https://revlog.example/api/track"],
  ["https://revlog.example/", "https://revlog.example/api/track"],
  ["https://example.com/revlog/", "https://example.com/revlog/api/track"],
  ["http://localhost:3000", "http://localhost:3000/api/track"],
  ["http://127.0.0.1:3000", "http://127.0.0.1:3000/api/track"],
])("the endpoint %s posts to %s", (endpoint, url) => {
  expect(revlogScript(endpoint, "agentdock")).toContain(
    `const url = ${JSON.stringify(url)};`,
  );
});

test("a product id cannot break out of its string or of a script tag", () => {
  const productId = '"; throw 1; </script>';
  visit({ productId });
  expect(beacons()[0].productId).toBe(productId);
  expect(revlogScript("https://revlog.example", productId)).not.toContain(
    "</script",
  );
});

test("a visit has the page, the referrer and the UTM tags", () => {
  vi.spyOn(document, "referrer", "get").mockReturnValue("https://x.com/");
  visit({
    search: "?utm_source=x&utm_medium=social&utm_campaign=launch&other=1",
  });

  expect(sendBeacon).toHaveBeenCalledExactlyOnceWith(
    "https://revlog.example/api/track",
    expect.any(String),
  );
  expect(beacons()).toEqual([
    {
      type: "visit",
      productId: "agentdock",
      visitorId: localStorage.getItem("revlog_visitor_id"),
      url: "http://localhost:3000/?utm_source=x&utm_medium=social&utm_campaign=launch&other=1",
      referrer: "https://x.com/",
      utm_source: "x",
      utm_medium: "social",
      utm_campaign: "launch",
    },
  ]);
  expect(fetchMock).not.toHaveBeenCalled();
  expect(document.cookie).toBe("");
});

test("a visit without UTM tags leaves them out", () => {
  visit();
  expect(Object.keys(beacons()[0])).toEqual([
    "type",
    "productId",
    "visitorId",
    "url",
    "referrer",
  ]);
});

test("a visitor keeps the same random id from one visit to the next", () => {
  visit();
  visit();
  localStorage.clear();
  visit();

  const [first, second, other] = beacons().map((event) => event.visitorId);
  expect(first).toMatch(/^\d+(-\d+){3}$/);
  expect(second).toBe(first);
  expect(other).not.toBe(first);
});

test("a visit is still sent when storage is blocked", () => {
  const blocked = vi.fn(() => {
    throw new DOMException("Blocked", "SecurityError");
  });
  vi.spyOn(globalThis, "localStorage", "get").mockImplementation(blocked);
  visit();
  expect(blocked).toHaveBeenCalled();
  expect(beacons()[0].visitorId).toMatch(/^\d+(-\d+){3}$/);
});

test.each([
  ["does not exist", undefined],
  ["refuses the event", () => false],
])("fetch sends the event when sendBeacon %s", (_, beacon) => {
  vi.stubGlobal("navigator", { sendBeacon: beacon });
  // A tracking failure must stay silent.
  fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
  visit();

  expect(fetchMock).toHaveBeenCalledExactlyOnceWith(
    "https://revlog.example/api/track",
    expect.objectContaining({ method: "POST", keepalive: true }),
  );
  expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toMatchObject({
    type: "visit",
    productId: "agentdock",
  });
});
