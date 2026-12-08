const products = new Map([
  ["/open/bluesky/", "app.blink.Blink.Bluesky.open"],
  ["/open/mastodon/", "app.blink.Blink.Mastodon.open"],
]);

function decodedPath(url) {
  if (url.pathname.includes("//")) return [];
  try {
    const parts = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);
    return parts.every((part) => !part.includes("/") && !part.includes("\\") && part !== "." && part !== "..")
      ? parts
      : [];
  } catch {
    return [];
  }
}

function isBlueskyLink(url, parts) {
  const [directory, actor = "", kind, key = ""] = parts;
  const validActor = /^did:[a-z0-9]+:[A-Za-z0-9._:%-]+$/.test(actor)
    || (actor.length <= 253 && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(actor));
  const post = parts.length === 4 && kind === "post" && /^[A-Za-z0-9._:~\-]{1,512}$/.test(key);
  return url.hostname === "bsky.app" && !url.port && directory === "profile" && validActor && (parts.length === 2 || post);
}

function isMastodonLink(parts) {
  const [first = "", second = "", third, fourth = ""] = parts;
  const username = /^[A-Za-z0-9_]{1,64}$/;
  const statusID = /^[1-9][0-9]{0,19}$/;
  if (first.startsWith("@") && username.test(first.slice(1))) {
    return parts.length === 1 || (parts.length === 2 && statusID.test(second));
  }
  if (first === "users" && username.test(second)) {
    return parts.length === 2 || (parts.length === 4 && third === "statuses" && statusID.test(fourth));
  }
  return parts.length === 3 && first === "web" && second === "statuses" && statusID.test(third);
}

export function decodeLink(page) {
  const scheme = products.get(page.pathname);
  const parameters = [...page.searchParams.entries()];
  if (!scheme || parameters.length !== 1 || parameters[0][0] !== "url") return null;
  const raw = parameters[0][1];
  if (new TextEncoder().encode(raw).length > 2048) return null;

  let original;
  try {
    original = new URL(raw);
  } catch {
    return null;
  }
  if (original.protocol !== "https:" || original.username || original.password || !original.hostname) return null;
  const parts = decodedPath(original);
  const valid = page.pathname === "/open/bluesky/" ? isBlueskyLink(original, parts) : isMastodonLink(parts);
  if (!valid) return null;

  original.search = "";
  original.hash = "";
  return { original, app: `${scheme}://open?url=${encodeURIComponent(original.href)}` };
}

if (typeof document !== "undefined") {
  const link = decodeLink(new URL(window.location.href));
  const status = document.getElementById("status");
  if (link) {
    status.textContent = `From ${link.original.hostname}`;
    const app = document.getElementById("app");
    app.href = link.app;
    app.hidden = false;
    const original = document.getElementById("original");
    original.href = link.original.href;
    original.hidden = false;
  } else {
    status.textContent = "This link is invalid.";
  }
}
