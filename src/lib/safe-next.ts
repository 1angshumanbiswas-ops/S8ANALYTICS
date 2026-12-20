// Returns the ?next= path from the current URL if it is a safe, same-site path (e.g. "/ai"), else null.
// Used by sign-in / sign-up to send learners back to the page they came from.
export function safeNextPath(): string | null {
  if (typeof window === "undefined") return null;
  const next = new URLSearchParams(window.location.search).get("next");
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return null;
  return next;
}
