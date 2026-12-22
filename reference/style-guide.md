# Script and video style guide: Mz

Mz is one guy with ADHD, in one room, having an ordinary day. All 40 scripts are in `scripts-40-mz.md`. Open `mz-scripts.html` to copy the prompt or voice script for any of them.

The structure and editing ideas come from studying one reel by @adhdroom. Use the method, not their character, lines, scenes or colours.

## 1. Script formula (45–55 seconds, 90–110 English words)

| Part | Time | Job | Pattern |
|------|------|-----|---------|
| Hook | 0–5s | Break a wrong belief | "Everyone thinks ___. It isn't." |
| Contrasts | 5–28s | 3 or 4 small truths | "He can ___. He can't ___." |
| Low point | 28–34s | Alone with it | One quiet line |
| Shame | 34–40s | The words they call themselves | Two words at most |
| Not alone | 40–45s | Widen the view | "There are so many ___." |
| One ask | 45–51s | A small kind action | "Send them: ___" |

Rules:
- One video, one feeling.
- One sentence, one scene. Change the picture when the sentence changes.
- Use things you can draw: a cold plate, not "neglecting self-care".
- The second half of each line carries the pain. Keep it short.
- Leave about half a second of silence between lines.
- Write Bangla fresh, the way you'd say it. Don't translate word by word.
- Never diagnose a viewer. Say "worth getting checked".
- Don't invent numbers or medical claims.

Test before making: read it aloud once. If you stumble, or a line needs explaining, rewrite it.

### Making a line hit

- Use one exact detail: "Red Bag Office", "the spinach is soup", an alarm named PLEASE.
- Let it be funny first, then true. The hurt line lands harder after a laugh.
- Give other people normal voices. They aren't villains, they just can't see it.
- End with something a viewer can do, answer or send. Not a cure.

### Seven formats

Don't post the same format twice in a row.

| Format | How it plays | Try |
|--------|--------------|-----|
| Contrast | What people see, then what is real | 1, 13, 39 |
| Two voices | Neat chat bubbles against his messy thoughts | 5, 27, 34 |
| Pile-up | Stickers crowd him, then everything drops | 6, 28, 38 |
| Clock | One time sticker flips through the day | 9, 11, 29 |
| Loop | The same action again, one thing different | 18, 24, 26 |
| Steps | One easy card unfolds into many | 14, 23 |
| Slow second | One moment held completely still | 4, 17, 40 |

## 2. Picture style: Sticker Buddy

| Element | Use |
|---------|-----|
| Page cream `#F2E8D9`, chip cream `#FBF3E4` | Paper and text chips |
| Purple `#5B2EB2`, night `#34246E` | Quiet, low moments |
| Pink `#EE2C6E` | Hair thread, overwhelm, key words |
| Gold `#FBB41A` | Hero's sweater, warmth |
| Aqua `#0FA892` | Calm, masking |
| Ink `#1B1340`, hair `#211848`, skin `#D88C45` | Outlines and hero |
| Fonts | Grandstander (English), Baloo Da 2 (Bangla), weight 800 |

- Ink outlines, white sticker edge, torn paper.
- One hero, Mz: curly navy hair, gold sweater, pink thread on top. Same in every video.
- The thread shows his attention: it bends toward a distraction, and goes limp when he shuts down.
- Pick a face for every line: Zoned out, Overwhelmed, "I'm fine", Guilty, Shut down, Hurt, Hyperfocused, Restless, Understood. See `emotions-en.png`.

## 3. Editing

**Places and camera (updated 22 Dec 2026):** use a new place for almost every line, and have Mz doing something, not only sitting. Push in on the feeling, pull out for the reveal, and move the camera with the voice. Still avoid: spinning rays, moving textures, or anything behind Mz that moves for no reason. Put the Mz watermark in the top right corner.

| Thing | How |
|-------|-----|
| Opening | Something moves in frame 1. Big title, one paper chip per word. |
| Title after hook | Shrink to a small chip at the top and keep it there. |
| Captions | Lower third, two halves, second half appears with the voice. |
| Scene change | Torn-paper wipe to a new place, or a straight cut on the beat. |
| Time passing | A small "Day 1, Day 2" sticker. |
| Overwhelm | Thoughts pile up faster and overlap. |
| Shut down | Everything clears. Hold one still face for a full second. |
| Inner voice | Large words stamped on screen. Use once or twice only. |
| Ending | Other faces appear, then one act of kindness. |

Keep text inside the safe area: below y=230, above y=1440, and clear of the right 230 px.

## 4. Sound

The reference reel's music and effects were not analysed. For your own videos:
- One soft voice, unhurried. Your own voice is best.
- Quiet room tone under everything.
- A few small sounds: knock, phone buzz, clock tick.
- Noise builds while thoughts race, then cuts to near silence.
- One warm chord at the ending.

## 5. Making one, step by step

**Quick way:** open `mz-scripts.html`, pick a script, record the voice, copy the prompt, then give Claude the prompt and your recording together.

**By hand:**

1. Pick a script, or write a new one with the formula above.
2. Change any line that doesn't sound like you.
3. Read it aloud and time it.
4. Record the voice. The scenes follow the voice timing.
5. Draw one scene per sentence. Start from `motion/scene-buddy.html`.
6. Render: `node render.mjs <en|bn> <outDir> <firstFrame:endFrame> scene-buddy.html` (12 frames per second; give the range for the full length). This makes picture frames only; join them with the voice and sound using ffmpeg.
7. Watch it on your phone with the sound off. The story should still make sense.
8. Post, then note how far people watch and how many share.

## 6. Checklist before posting

- [ ] First frame moves and shows the hook
- [ ] Nothing in the background moves for no reason
- [ ] One feeling only
- [ ] Every sentence has its own picture
- [ ] Captions readable on a phone
- [ ] Ends with one kind action
- [ ] No "you have ADHD"
- [ ] Nothing copied from another creator
