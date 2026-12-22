# MZ's Room: website plan

Approved by the owner on 23 December 2026.

## The idea

You don't land on a web page. You land in MZ's messy paper room, and he looks up at you. Everything in the room is a door to something: the notepad shelf has printable tips, the desk has the test, the window opens onto the street where everyone else with ADHD lives.

**The feeling to aim for:** "Finally, somewhere that gets me." Cosy and playful, but honest. MZ is never a cheerleader.

**It has failed if:** it looks amazing but you can't find help in 10 seconds, it overwhelms the people it is for, or it tells someone they have ADHD.

## The room

```
 +----------------------------------------------------------+
 |  [window: day/night]     [notepad shelf]      [TV]       |
 |   THE STREET              40 NOTEPADS       EPISODES     |
 |   community                                              |
 |                    ( MZ )                                |
 |  [bed]            "what's up?"          [desk + lamp]    |
 |   CALM CORNER                             THE TEST       |
 |        [the MESS]              [toy box]        [door]   |
 |         easter egg             TRICK TOYS     GET HELP   |
 +----------------------------------------------------------+
   Always at the bottom: Tips | Test | Toys | Street | Help
```

The plain menu at the bottom is always there. Nobody has to hunt around the room.

## What is inside

| Place | What it does |
|---|---|
| **Live MZ** | Blinks, breathes, follows your cursor or finger, changes between his 9 faces, reacts to taps. His pink thread bends toward whatever you point at. |
| **MZ helps you** | He asks "What's happening right now?" You tap one: can't start, too much, forgot something, can't sleep, feeling low. He gives one small step, then the matching notepad. |
| **40 notepads** | One for each everyday problem in your 40 scripts: starting, time, forgetting, messages, mess, sleep, money, study and more. Each has "why it happens", 3 tricks and a page to fill in. Print or download as PDF, A4 and US Letter. |
| **The test** | The recognised 6-question adult ADHD screener, one question per paper card, with MZ beside you. Then a separate, playful "How does your brain work?" quiz that picks your first 3 notepads. |
| **Trick toys** | Five-minute start (MZ works beside you), brain dump (throw thoughts at a wall, keep one), dinner wheel (it decides for you), and a paper to-do list you get to crumple. |
| **The street** | The community. Every member gets a small paper house. Lit windows show who is around. Post a thought, reply, or tap "me too". |
| **Episodes** | Your MZ videos, each linked to its notepad. |
| **Calm corner** | Slow breathing with MZ, soft rain, nothing to do. |
| **Get help** | How to talk to a doctor, and crisis contacts by country. |

## Look and movement

- Sticker Buddy style, exactly as in your videos: torn paper, white sticker edges, ink outlines, cream `#F2E8D9`, purple `#5B2EB2`, pink `#EE2C6E`, gold `#FBB41A`, aqua `#0FA892`, Grandstander font.
- The room is built from flat paper layers at different depths, like a pop-up book. It shifts gently as you move.
- Places open by folding or tearing the paper.
- **Your own rule stays:** nothing in the background moves without a reason. MZ is the thing that moves.
- Calm mode turns off movement. Sound is off until someone turns it on.
- Community avatars are your creatures (the MESS, the idea bulb, the duck), not people. This keeps your character rule and keeps members anonymous.

## Three ways to build it

| Way | Good | Bad |
|---|---|---|
| **A. Paper pop-up world (my pick)** | Uses the MZ art you already have. Looks like nothing else. Fast on phones. | You can't walk around freely in it. |
| B. Full 3D like your two examples | Very impressive. | MZ must be remade in 3D and loses the paper look. Slower on cheap phones. |
| C. Normal website with MZ animations | Simplest. | Not the special place you described. |

## Test rules

- Use the 6-question ASRS screener with its wording, answers and scoring unchanged, plus its copyright notice and citation. Its authors allow free use, though they prefer websites to link to their PDF, so we link to that too. Terms get checked again before launch.
- It is a screener for adults, not a diagnosis and not a "percent ADHD" score. The result says either "worth getting checked" or "this screener didn't flag it, but your struggles are still real".
- Answers stay on the person's own device. We never store them.

## Community rules

- Adults only (18+), nicknames only, no private messages at the start.
- A new member's first posts wait for approval. Everyone can report and block.
- Posts that mention self-harm show crisis help straight away and go to the top of your review list.
- No selling, no medication dosing advice, no diagnosing each other.
- **Someone must check posts every day.** At first that is you, from a simple approve/remove page.
- Ofcom says UK online safety rules can reach even small community forums. Whether they apply to a site run from Bangladesh needs checking before this part opens.

## How it is made

Technical choices, all mine to change if you object:

- **Site:** Astro with React for the live parts, so tip pages load fast and show up on Google.
- **MZ and the room:** SVG taken from `reference/art-source/`, animated with GSAP.
- **Accounts and posts:** Supabase. **Hosting:** Cloudflare Pages.
- **Limits:** first view under 2 MB, smooth on a mid-range Android phone, fully usable by keyboard and screen reader.
- **MZ's help is written in advance, not AI chat.** It is free, instant and can't say something harmful. AI chat can come later.

## Cloud build schedule

One cloud task runs every night at **2:32 AM Dhaka**. It reads this plan, does the next step, tests it, saves its work with screenshots, and ticks the step off. If a step isn't finished, it carries on the next night. At a **STOP** it does nothing until you say OK.

| Night | Step |
|---|---|
| 1 | Project set up, colours, torn-paper pieces |
| 2 | Live MZ: 9 faces, blinking, following, pink thread |
| 3 | The room, day and night, opening places |
| **STOP 1** | **You look at the room and MZ. Does it feel right?** |
| 4 | MZ helps you |
| 5 | Notepad design, printing, first 3 notepads |
| 6 | Notepads 4 to 20 |
| 7 | Notepads 21 to 40 |
| 8 | The test and the brain quiz |
| 9 | Trick toys |
| 10 | Episodes, calm corner, help page, phone polish |
| **STOP 2** | **You read the tips and try it. Then it can go public, without the community.** |
| 11 | Accounts, paper houses, posting |
| 12 | Replies, "me too", reporting, your approval page |
| 13 | Lit windows, safety testing |
| **STOP 3** | **You test the community with a few friends before it opens.** |

If every step fits its night, that is 13 nights of building plus your three checks. Some steps may take more than one.

Tips are written from trusted sources such as the NHS, CDC and CHADD, with the source on each notepad. Having a clinician read them before launch would be a real plus.

## What is needed from you

| When | What |
|---|---|
| Before night 1 | Done: this private GitHub project holds MZ's art, the scripts, the style guide and this plan. |
| By STOP 1 | A Cloudflare account, so you get a private preview link. Until then you get screenshots. |
| By STOP 2 | A domain. `mzisnotlazy.com` is the natural one; check it is still free. |
| By night 11 | A Supabase account. |

Cloud runs use your Claude plan's limits. The large video files stay on your computer; episodes play from YouTube once your channel is live.

## Not in the first version

AI chat, private messages, a phone app, payments, Bangla, and walking around in 3D.
