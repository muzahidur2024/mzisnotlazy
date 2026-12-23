# Progress

## From the owner

(Nothing yet.)

## 24 December 2026, step 3: The room. Done. Now at STOP 1.

- **Works now:** the front page is MZ's room. It has day, evening and night, by the visitor's own clock. Seven things open a place: the paper unfolds, then rips open. Poke MZ or the laundry and they answer. Every page has the bottom menu, Calm mode and a sound switch.
- **Checked:** 74 unit tests and 76 browser tests pass, covering tap, keyboard and menu for every place. The room is under 0.7 MB. On a computer slowed 4 times, at most 4 in 299 frames were late. Pictures are in `progress/step-03/`.
- **Not checked:** a real phone, or how the sounds sound to a person.
- **Not built yet:** the seven places are "not yet" notes. Get help already says to call local emergency services and links to Find A Helpline. I could only confirm that site through search, so open it once yourself.
- **Choices:** the menu has a sixth button, More, for Episodes and Calm corner, so every place is in it. I wrote the laundry's lines and the "not yet" notes, so change any that sound wrong.
- **For the next session:** places are in `src/places.ts`. When one is built, give it its own page and take it out of `src/pages/[place].astro`. After changing room art, run `node scripts/bake-rims.mjs`. No blurred shadows on things that move: they made the room jerky.
- **Needed from the owner:** (1) Look at the room and say OK for STOP 1. (2) The nightly computer can't open outside websites, so it can't check sources for the notepads or the test. In the cloud environment's settings, under Network access, add to Allowed domains: `www.hcp.med.harvard.edu`, `www.nhs.uk`, `www.cdc.gov`, `chadd.org`, `findahelpline.com`. Leave "Allow package managers" ticked.

## 23 December 2026, step 2: Live MZ. Done.

- **Works now:** MZ is alive on `/kit/mz`. He has all 9 moods, breathes, blinks, sits and stands. His eyes and pink thread follow a mouse, a finger or the keyboard. Tap him and he answers in words.
- **Checked:** 67 unit tests and 26 browser tests pass on phone and desktop sizes. With the CPU slowed 4 times he still runs at 60 frames a second, with about 3 in 100 frames late. Pictures are in `progress/step-02/`.
- **Not checked:** a real phone. The speed test is a slowed-down computer, so please look when there is a preview link.
- **Choices:** when he is shut down his thread flops over, as the style guide says, though `emotions-en.png` shows it upright. Tapping him then never makes him perform. I wrote his tap lines myself (`src/mz/reactions.ts`), so change any that don't sound like him.
- **For the next session:** use `<Mz mood pose onReact>`, and show the line from `onReact` as text. `MzStill` is a picture with no script. Calm mode helpers are in `src/lib/calm.ts`. After changing his drawing, run `node scripts/bake-rims.mjs`. Run `npm run test:smooth` on its own.
- **Needed from the owner:** nothing new.

## 23 December 2026, step 1: Foundations. Done.

- **Works now:** torn-paper chips, buttons, cards and sheets in all the brand colours, plus three stickers (the MESS, the idea bulb, the TASK). `/kit` shows them all. `/` is a small "isn't ready yet" page.
- **Checked:** 13 unit tests and 10 browser tests pass on phone and desktop sizes, including accessibility, page weight, and Calm mode by keyboard. Pictures are in `progress/step-01/`.
- **Choices:** torn edges are CSS shapes, not the video filters, so they stay fast (`src/paper/tear.ts`). White text on pink is only for big bold words. Aqua gets dark text, because white is too hard to read on it.
- **For the next session:** use `Paper`, `PaperButton` and `Sticker`. Ink-line helpers are in `src/art/ink.tsx`. Calm mode is `data-calm` on `<html>`, saved as `calm` in localStorage; script-driven movement must check it too. If Playwright can't find its browser, set `CHROMIUM_PATH` to an installed one.
- **Needed from the owner:** give the Claude app on GitHub access to this project before making it private.
