import { DOWNLOAD_URL, SPONSOR_URL } from "./links";

/** The clicks to record, as [CSS selector of the link, event type]. */
const TRACKED_CLICKS = [
  [`main a[href="${DOWNLOAD_URL}"]`, "download"],
  [`footer a[href="${SPONSOR_URL}"]`, "sponsor_click"],
];

/** The URL events are posted to, or null if the endpoint is not allowed. */
function trackUrl(endpoint: string) {
  const url = URL.parse(endpoint);
  if (!url) return null;
  const isLocal =
    url.protocol === "http:" &&
    ["localhost", "127.0.0.1"].includes(url.hostname);
  if (url.protocol !== "https:" && !isLocal) return null;
  return `${url.origin}${url.pathname.replace(/\/+$/, "")}/api/track`;
}

/** A value as a JavaScript literal that cannot close a `<script>` tag. */
const toLiteral = (value: unknown) =>
  JSON.stringify(value).replaceAll("<", "\\u003c");

/**
 * The source of the optional revlog tracking script, or null when tracking is
 * off: a value is missing, or the endpoint is not allowed.
 */
export function revlogScript(endpoint?: string, productId?: string) {
  const url = endpoint && productId ? trackUrl(endpoint) : null;
  if (!url) return null;

  return `(() => {
  const url = ${toLiteral(url)};
  const productId = ${toLiteral(productId)};
  const clicks = ${toLiteral(TRACKED_CLICKS)};

  // Storage can be blocked. The id then only lasts until the page is closed.
  const key = "revlog_visitor_id";
  let visitorId;
  try { visitorId = localStorage.getItem(key); } catch {}
  if (!visitorId) {
    visitorId = crypto.getRandomValues(new Uint32Array(4)).join("-");
    try { localStorage.setItem(key, visitorId); } catch {}
  }

  // The body is sent as plain text, which needs no CORS preflight.
  const send = (type, data) => {
    const body = JSON.stringify({ type, productId, visitorId, ...data });
    if (navigator.sendBeacon?.(url, body)) return;
    fetch(url, {
      method: "POST",
      body,
      keepalive: true,
      mode: "no-cors",
      credentials: "omit",
    }).catch(() => {});
  };

  const visit = { url: location.href, referrer: document.referrer };
  const params = new URLSearchParams(location.search);
  for (const name of ["utm_source", "utm_medium", "utm_campaign"]) {
    if (params.get(name)) visit[name] = params.get(name);
  }
  send("visit", visit);

  document.addEventListener("click", (event) => {
    for (const [selector, type] of clicks) {
      if (event.target.closest(selector)) send(type);
    }
  });
})();`;
}
