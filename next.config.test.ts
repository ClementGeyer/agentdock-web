import { expect, test } from "vitest";
import nextConfig from "@/next.config";

test("the X-Powered-By header is off", () => {
  expect(nextConfig.poweredByHeader).toBe(false);
});

test("every path gets the security headers", async () => {
  expect(await nextConfig.headers?.()).toEqual([
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
  ]);
});
