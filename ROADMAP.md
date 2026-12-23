# Roadmap

Each night's session does the **first unticked line**, from top to bottom. Tick a step only when every "Done when" is true and checked. A STOP line is ticked only by the owner, or by Claude in a chat where the owner said OK. Never tick a STOP line from a nightly run.

## Part 1: MZ and his room

- [x] **Step 1. Foundations.** Project set up, colours, fonts, paper pieces: torn chip, sticker, button, sheet, paper background. A `/kit` page shows them all.
  - Done when: build and tests pass, and `/kit` sits next to the stills without looking like a different brand.
- [x] **Step 2. Live MZ.** One MZ component: 9 named moods, blinking, breathing, eyes and thread that follow pointer or touch, tap reactions, sitting and standing. Calm mode holds him still but keeps his moods.
  - Done when: all 9 moods match `reference/look/emotions-en.png`, and he stays smooth with a 4x slowed CPU.
- [x] **Step 3. The room.** MZ's messy bedroom in paper layers with gentle depth, day and night by local time, every object in the PLAN map labelled and opening its place with a fold or tear. Places not yet built show a friendly paper "not yet" note. Bottom menu, Calm mode, sound switch.
  - Done when: a phone user can reach every place by tapping, by keyboard and from the menu, and first view is under 2 MB.
- [ ] **STOP 1. The owner has seen the room and MZ and said OK.**

## Part 2: Help

- [ ] **Step 4. MZ helps you.** "What's happening right now?" with 5 choices: can't start, too much, forgot something, can't sleep, feeling low. Each gives one small step at a time, then the matching notepad. "Feeling low" always shows the way to real help too.
  - Done when: any choice reaches a useful step in 2 taps.
- [ ] **Step 5. Notepads: design and first 3.** Shelf page with search and topics, notepad page (why it happens, 3 tricks, a page to fill in, sources), clean print layout for A4 and US Letter, PDF download. Write numbers 9, 17 and 34 of the 40.
  - Done when: both PDFs were looked at as images: nothing cut off, light on ink, readable in black and white.
- [ ] **Step 6. Notepads up to 20 done.** Next ones in number order.
- [ ] **Step 7. All 40 notepads done.**
  - Done when (steps 6 and 7): each has its own useful tricks, not the same advice reworded, with real sources opened and checked.
- [ ] **Step 8. The test and the brain quiz.** Follow "The test" in `CLAUDE.md`. Then a separate playful quiz that picks 3 notepads.
  - Done when: scoring is covered by tests, nothing leaves the device, and the results never say "you have ADHD".
- [ ] **Step 9. Trick toys.** Five-minute start with MZ working beside you, brain dump wall, dinner wheel, crumple-able to-do list. All saved only on the device.
- [ ] **Step 10. The rest and polish.** Episodes page (YouTube embeds, clear placeholder until links exist), calm corner, get-help page with crisis contacts checked against official sources, about page, privacy page, share images, speed and accessibility pass on every page.
- [ ] **STOP 2. The owner has read the tips, tried the site and said OK.**

## Part 3: The street

Needs a Supabase project from the owner. Until then build against the local Supabase setup and mocks.

- [ ] **Step 11. Accounts and posting.** 18+ check, nickname, creature avatar, paper house, posting to the street. Row-level security on every table, with tests that try to break it.
- [ ] **Step 12. Replies and safety.** Replies, "me too", report, block, delete my account, first posts held for approval, crisis words show help and go to the top of the review list, approve/remove page for the owner.
- [ ] **Step 13. Lit windows and safety testing.** Who is around right now, rate limits, spam checks, community rules page, a security review of the whole street, and a plain note on what to check about UK online safety rules before opening.
- [ ] **STOP 3. The owner has tested the street with friends and said OK.**
