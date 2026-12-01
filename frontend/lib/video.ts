// what to do with NEXT_PUBLIC_DEMO_VIDEO. Kept free of React so it can be tested on its own.
export type DemoVideo =
  | { kind: "mp4"; src: string }
  | { kind: "vimeo"; src: string }
  | { kind: "youtube"; src: string }
  // href is set when there is something to link to, so the video is never unreachable
  | { kind: "none"; href: string | null };

const YT_ID = /^[A-Za-z0-9_-]{11}$/;

// youtu.be/<id>, youtube.com/watch?v=<id> and youtube.com/embed/<id>, with or without https:// and www
export function youtubeId(raw: string): string | null {
  const text = raw.trim();
  let u: URL;
  try {
    u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const host = u.hostname.replace(/^(www|m)\./, "");
  const parts = u.pathname.split("/").filter(Boolean);
  let id: string | null = null;
  if (host === "youtu.be" && parts.length === 1) id = parts[0];
  else if (host === "youtube.com") {
    if (parts.length === 1 && parts[0] === "watch") id = u.searchParams.get("v");
    else if (parts.length === 2 && parts[0] === "embed") id = parts[1];
  }
  return id && YT_ID.test(id) ? id : null;
}

export function parseVideo(raw: string): DemoVideo {
  const url = raw.trim();
  if (/\.(mp4|webm)(\?.*)?$/i.test(url)) return { kind: "mp4", src: url };
  if (/^https:\/\/player\.vimeo\.com\//.test(url)) return { kind: "vimeo", src: url };
  const id = youtubeId(url);
  if (id) return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };
  if (!url) return { kind: "none", href: null };
  // only ever link to a web address or a path on this site
  if (/^https?:\/\//i.test(url) || /^\/(?!\/)/.test(url)) return { kind: "none", href: url };
  return { kind: "none", href: /^[a-z][a-z0-9+.-]*:/i.test(url) ? null : `https://${url}` };
}
