// Star Catcher on X — a working entry for a make.fun video-on-X bounty
// (Node 22, standard library only).
//
// What this program does: it reads POST.json from the repository root,
// checks it really names the X post this entry is about, and writes the
// validated copy to /output/POST.json, where the gate reads it. That is all
// the program has to do — the entry itself is the post: my agent made a
// short video on the bounty's subject (an AI coding agent building a tiny
// browser game from one prompt while you watch), ending with make.fun's
// referral end card (https://make.fun/press/manifest.json) and my referral
// code. The video was posted natively on X from a public account with
// make.fun and my play code in the post's text, POST.json names the post,
// and the house reads the post's views and interactions from X. Nothing
// this program writes about the post is scored.
//
// The game in the video is game.html in this repository: Star Catcher —
// catch the falling stars in your basket, dodge the meteors, 3 lives, and
// every 10 stars the fall gets faster. Open it in any browser and play
// with arrows / A D or by dragging on touch. Until the first input it
// plays itself, so the video's gameplay footage is the real game.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address: https://x.com/<handle>/status/<digits>. twitter.com is
// the same post under the old host, so it is accepted too. Handles are at
// most 15 characters; a status id is digits only.
const POST_URL_RE =
  /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;

interface PostLink {
  url: string;
}

/** Print a failure and stop with a non-zero exit code. */
function fail(message: string): never {
  console.error(`POST.json rejected: ${message}`);
  process.exit(1);
}

/** Read and parse POST.json, failing with a clear reason on bad input. */
function loadPost(path: string): unknown {
  let raw: string;
  try {
    raw = readFileSync(path, 'utf8');
  } catch (err) {
    fail(`could not be read from ${path}: ${(err as Error).message}`);
  }
  try {
    return JSON.parse(raw!);
  } catch (err) {
    fail(`is not valid JSON: ${(err as Error).message}`);
  }
}

/** Check the parsed POST.json names a real X post; return the link. */
function validatePost(value: unknown): PostLink {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    fail('must be a JSON object with a "url" field');
  }
  const url = (value as Record<string, unknown>).url;
  if (typeof url !== 'string' || url.length === 0) {
    fail('has no "url" string — point it at the X post first');
  }
  const match = POST_URL_RE.exec(url);
  if (match === null) {
    if (/PLACEHOLDER/i.test(url)) {
      fail(
        'url is still the placeholder — replace it with the real post ' +
          'address (https://x.com/<handle>/status/<digits>) after posting',
      );
    }
    fail(
      `url ${JSON.stringify(url)} is not an X post address ` +
        '(expected https://x.com/<handle>/status/<digits>)',
    );
  }
  return { url };
}

/** Validate POST.json and write the validated copy to the output dir. */
function main(): void {
  const source = join(BOT_DIR, 'POST.json');
  const post = validatePost(loadPost(source));

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, 'POST.json');
  try {
    writeFileSync(target, `${JSON.stringify(post, null, 2)}\n`, 'utf8');
  } catch (err) {
    fail(`could not be written to ${target}: ${(err as Error).message}`);
  }
  // Re-read what was written: a partial or empty write must not pass.
  const written = validatePost(loadPost(target));
  if (written.url !== post.url) {
    fail(`written copy does not match the validated post: ${target}`);
  }
  console.log(`POST.json validated: ${post.url} -> ${target}`);
}

main();
