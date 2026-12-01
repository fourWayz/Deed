// node --experimental-strip-types --test lib/video.test.ts
import test from "node:test";
import assert from "node:assert/strict";
import { parseVideo, youtubeId } from "./video.ts";

const ID = "dQw4w9WgXcQ";
const EMBED = `https://www.youtube-nocookie.com/embed/${ID}?rel=0`;

test("the three youtube url forms give the same embed", () => {
  for (const url of [
    `https://youtu.be/${ID}`,
    `https://www.youtube.com/watch?v=${ID}`,
    `https://youtube.com/embed/${ID}`,
    `youtu.be/${ID}?si=share`,
    `https://www.youtube.com/watch?t=10&v=${ID}`,
  ]) {
    assert.deepEqual(parseVideo(url), { kind: "youtube", src: EMBED }, url);
  }
});
test("a bad value is not embedded but stays reachable", () => {
  for (const url of ["https://www.youtube.com/watch?v=short", `https://notyoutube.com/watch?v=${ID}`, "https://example.com/demo"]) {
    assert.equal(youtubeId(url), null, url);
    assert.deepEqual(parseVideo(url), { kind: "none", href: url }, url);
  }
});
test("nothing set, or a script url: placeholder with no link", () => {
  assert.deepEqual(parseVideo("  "), { kind: "none", href: null });
  assert.deepEqual(parseVideo("javascript:alert(1)"), { kind: "none", href: null });
});
test("mp4 and vimeo keep their own paths", () => {
  assert.equal(parseVideo("https://example.com/demo.mp4?x=1").kind, "mp4");
  assert.equal(parseVideo("https://player.vimeo.com/video/1").kind, "vimeo");
});
