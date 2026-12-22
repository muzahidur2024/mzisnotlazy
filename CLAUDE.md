# MZ's Room (mzisnotlazy)

A cosy, animated paper-cut website for adults with ADHD. You land in MZ's messy room; everything in it opens a place. Read `PLAN.md` for the design (approved by the owner), `ROADMAP.md` for the current step, `PROGRESS.md` for what earlier sessions did.

The owner has ADHD, is not a programmer, and reads your notes on a phone. Write to them in short, plain sentences.

## Never break these

1. Never tell anyone they have ADHD. Say "worth getting checked".
2. Never draw female characters. MZ is a boy; any extras are boys with short hair. Mom is never drawn, only an envelope character. Community avatars are creatures, never people.
3. Never copy @adhdroom: no all-orange hero, white crowd, teal title strip with lime words, and none of their scripts or scenes.
4. No invented numbers, studies, quotes, members, reviews or medical claims. Every tip page lists its real source. No medication dosing advice.
5. Test answers are never sent anywhere or stored on a server.
6. No secrets in the repo. Use `.env.example` with empty values.
7. English only.
8. Backgrounds hold still unless there is a reason to move. MZ is the thing that moves.
9. No words like "crazy", "lazy" (except in the brand name and when naming the insult MZ hears), "suffer from", or "superpower".

## Voice

Honest, warm, a little funny, never a cheerleader. Funny first, then true. Exact details ("the spinach is soup"). Short sentences. People are not broken and other people are not villains. End on connection or one small step, not a cure.

## Look: Sticker Buddy

Study `reference/look/emotions-en.png`, `reference/look/covers/` and `reference/stills/` before drawing anything. Match them.

| Name | Colour | Use |
|---|---|---|
| cream | `#F2E8D9`, chips `#FBF3E4` | page and text chips |
| purple / night | `#5B2EB2` / `#34246E` | quiet, low moments |
| pink | `#EE2C6E` | hair thread, overwhelm, key words |
| gold | `#FBB41A` | MZ's sweater, warmth |
| aqua | `#0FA892` | calm |
| ink | `#1B1340` | outlines and text |
| hair / skin / jeans | `#211848` / `#D88C45` / `#2F2560` | MZ |

Torn paper edges, white sticker rim, thick ink outlines, soft drop shadow, slight tilt, paper grain. Font: Grandstander 800 (open licence, self-host it); body text may use a lighter weight. Do not drift into rounded-card, gradient, generic web style.

MZ: curly navy hair, gold sweater, dark jeans, white shoes, one pink curl of thread on top of his hair. The thread shows his attention: it bends toward a distraction and goes limp when he shuts down.

## Where the art is

`reference/art-source/` draws everything as SVG strings in plain JavaScript. It was written for rendering videos, so port what you need into clean components; do not ship these files.

- `scene-buddy.html`: colours `C`, paper helpers `P R D I G T`, `tear()` (torn-edge filters), `face(m, o)` with every expression (zone, hope, race, panic, squeeze, look, mask, crack, cry, guilt, shut, hurt, focus, rest, ok), `head()`, `BLINK`. Open it with `?view=faces` to see all the faces.
- `start-scenes.js`: full body `man(o)` with arm and leg posing (`ik`), `tuftArt` (the pink thread), the TASK character, `wall`, `windowA`, `plant`, `deskA`, `chip`, `phoneI`.
- `mom-scenes.js`: `roomZ('eve'|'rain'|'nite')`, `mess()`, `bedZ(color)`: the messy bedroom. Best base for the main room.
- Creatures: `room-scenes.js` the MESS, `idea-scenes.js` the idea bulb, `stuck-scenes.js` duck, laptop and burger, `plan-scenes.js` the PLAN and the PHONE, `party-scenes.js` the "?" worries, `hide-scenes.js` the dish mountain and snail, `drone-scenes.js` the drone, `quiet-scenes.js` the speech bubble.
- `player.js` and `build-video.py` show how the pieces were put together.

The torn-edge effect uses SVG filters, which are slow when animated. Bake paper edges into paths or images for anything that moves.

`reference/scripts/scripts-40-mz.md` holds the 40 everyday situations; the 40 notepads follow the same numbers. `reference/scripts/launch-pack.md` has the social names and episode list.

## Build

Astro with React islands, TypeScript, GSAP, plain CSS with variables. Static output for Cloudflare Pages. Supabase from step 11. Vitest for logic, Playwright for flows and screenshots.

- First view under 2 MB. Smooth on a mid-range Android phone. Design for 390 px wide first, then desktop.
- Everything works by keyboard and screen reader. Real text, real buttons, visible focus, AA contrast.
- Respect `prefers-reduced-motion`, plus a visible Calm mode switch. Sound off by default.
- The plain bottom menu (Tips, Test, Toys, Street, Help) is on every page.
- Only one `h1` per page. Every tip has its own indexable URL.
- Site-wide footer line: "Stories and tricks, not medical advice."

## The test

Before writing it, read the current terms and wording at https://www.hcp.med.harvard.edu/ncs/asrs.php. Use the 6-question ASRS v1.1 screener with wording, answer options and scoring unchanged, its copyright notice, the Kessler et al. 2005 citation, and a link to the official PDF. If you cannot open the official source, do not write the questions from memory: build the page around a clearly marked gap and say so in `PROGRESS.md`. The 18-question version needs separate permission, so never use it.
