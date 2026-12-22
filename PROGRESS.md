# Progress

## From the owner

(Nothing yet.)

## 23 December 2026, step 1: Foundations. Done.

- **Works now:** torn-paper chips, buttons, cards and sheets in all the brand colours, plus three stickers (the MESS, the idea bulb, the TASK). `/kit` shows them all. `/` is a small "isn't ready yet" page.
- **Checked:** 13 unit tests and 10 browser tests pass on phone and desktop sizes, including accessibility, page weight, and Calm mode by keyboard. Pictures are in `progress/step-01/`.
- **Choices:** torn edges are CSS shapes, not the video filters, so they stay fast (`src/paper/tear.ts`). White text on pink is only for big bold words. Aqua gets dark text, because white is too hard to read on it.
- **For the next session:** use `Paper`, `PaperButton` and `Sticker`. Ink-line helpers are in `src/art/ink.tsx`. Calm mode is `data-calm` on `<html>`, saved as `calm` in localStorage; script-driven movement must check it too. If Playwright can't find its browser, set `CHROMIUM_PATH` to an installed one.
- **Needed from the owner:** give the Claude app on GitHub access to this project before making it private.
