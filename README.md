# IELTS Practice Quest

A browser game built from the IELTS class materials from 11 November to 7 December:

- **Homework (11 Nov):** prepositions *in / on / at* and food vocabulary
- **Lecture 2 (12 Nov):** advertising vocabulary, collocations and grammar
- **Speaking slides + Part 1 recording (18 Nov):** test format, A-R-E, OREO, tidiness questions
- **Writing slides (19 Nov):** essay types, PEEL, overviews, linkers, formal style
- **A memorable trip (7 Dec):** travel words, -ed sounds, past simple vs past continuous, Part 1/2/3 travel questions
- **Reading tips slides:** the test format, skim vs scan, paraphrases, True/False/Not Given, matching headings, word limits

It has seven lessons and 44 activities:

| Type | What students do |
|---|---|
| Q&A | Multiple choice, with keys A–D or 1–4 |
| Fill | Type the missing word, or tap it from a word box |
| Drag | Sort, match or order items. Works with a mouse, touch, or tap-to-place |
| Speak | Answer Part 1, 2 and 3 questions out loud or by typing |
| Write | Short Task 1 and Task 2 writing tasks |

- Public site: https://sang-ute.github.io/ielts-bich-game/
- Class version on claude.ai: https://claude.ai/artifact/WfkyKywkapCviNqJuL7cLR (opens for people the owner shares it with)

## IELTS mock test (computer-delivered style)

`site/mock/` runs a full Academic test the way the computer-delivered IELTS does: **Listening** (4 parts,
40 questions; the recording plays once, then 2 minutes to check) → **Reading** (3 passages, 40 questions,
60 minutes, passage and questions side by side) → **Writing** (Task 1 with a chart, Task 2, 60 minutes, word
count) → **Speaking**, which the teacher runs live while the page records each part.

- Exam rules in the browser: the test must stay in **full screen** (leaving it covers the test and is counted),
  only **Ctrl/Cmd + C, X, V** work (Ctrl+F, select all, print, F-keys are blocked and counted), no spellcheck,
  a custom right-click menu to **highlight** in four colours, text size and colour settings, a Review flag and
  a question navigator. The sections run on with a 60-second start screen between them.
- Answers are kept in the browser as she goes (a reload continues where she was). At the end of Writing the
  80 answers and both essays go to the score sheet with a work ID, plus counts of full-screen exits, tab
  switches and blocked keys. Essays and recordings are "free answers" (correct answer `—`): on the marking
  page they get a feedback box instead of ✓/✗ and are not counted in the score.
- Each speaking part is uploaded to the teacher's Drive folder in Settings **B4** (or the `RECORDINGS_FOLDER`
  script property) and linked on the marking page and the student's View your work page.
- Content is in `site/mock/test1.js`; the listening audio was made with Kokoro TTS. For a new test, copy
  `test1.js`, change `id` and `lesson`, and add the page to the dashboard.

## Teacher sign-in

The dashboard and the marking pages (`?teacher`) use **Sign in with Google**. The page gets a signed
Google ID token and sends it with every teacher request; the class script checks the token with Google
(right app, not expired, verified email) and only answers when the email is the teacher's. The email is
kept in the score sheet's *Settings* tab (B2), not in this public repo. Students' own `?work=` links don't
need sign-in.

To set it up once: in [Google Cloud Console](https://console.cloud.google.com/apis/credentials) create an
**OAuth client ID** of type *Web application* with authorised JavaScript origin
`https://sang-ute.github.io` (add `http://localhost:8765` to test locally). Put the client ID in
`site/config.js` as `googleClientId` and in cell B3 of the *Settings* tab. A client ID is public by design.

## Teacher dashboard

https://sang-ute.github.io/ielts-bich-game/dashboard/ lists every homework page with **Open**, **Copy link**
(to send to a student) and **Mark** buttons. After the teacher signs in with Google (see *Teacher sign-in*) it also shows the latest
exam and reading submissions: score, time spent, and whether they are marked. Add a new page to the `SITES`
list at the top of `site/dashboard/dashboard.js`. The page isn't linked from the student site.

## Build your hometown (just for fun)

`site/hometown/` is a game from the Hometown lesson, not an exam: seven mini-games (opposites memory,
a 60-second speed round, collocations, talking about change, a sentence builder, spot the mistake, and a
speaking corner with Part 1/2/3 timers). Each win builds a place in a little town picture. Stars are kept in
the browser only; the page doesn't load `config.js`, so nothing is sent to the score sheet.

## Reading tests

`site/reading/` has three IELTS Academic-style passages that get harder (17, 20 and 23 minutes,
following the slides' time plan). Together they have 40 questions, like the real test:
matching headings, matching information, True/False/Not Given, Yes/No/Not Given, multiple choice,
sentence and summary completion with word limits, and short answers.
https://sang-ute.github.io/ielts-bich-game/reading/

- Passage on the left, questions on the right, each scrolling on its own, like the computer IELTS test. The results page, *View your work* and the teacher's marking page use the same layout. On a phone, tabs switch between them.
- Every answer, the timer and past scores are saved in the browser, so a student can close the page and carry on.
- Completion answers over the word limit are marked wrong, as in the real test, and a live word count warns first.
- Results show the score, a rough band, and an explanation for every question with the line from the passage.
- Finished tests are sent to the class sheet with every answer, exactly like the weekly exams (below),
  so they appear on the marking page and in *View your work*.

Passages and questions are in `site/reading/tests.js`; the file header describes the format.

## Weekly exams

Each homework exam is its own page under `site/exam/`, written in Times New Roman:

- **Week 4** (`site/exam/week-4/`): -ed sounds and listening, 34 questions, 30 minutes.
  https://sang-ute.github.io/ielts-bich-game/exam/week-4/
  The listening clips in `audio/` (MP3, made with the open-source Kokoro voices) play at most twice. Questions, answers and explanations
  are at the top of `exam.js`. The final score goes to the class sheet when `scriptUrl` is set.

Every exam submission also saves each answer, so it can be checked later:

- **Students** get a **View your work** button on the results page, and the start page lists
  their past attempts. Each attempt has a private link (`?work=<id>`) that shows every answer,
  the correct answer, and the teacher's marks and comments once they are added.
- **Teacher:** open `exam/week-4/?teacher` (or `reading/?teacher`; both list every exam and reading test) and sign in with the teacher's Google account (see *Teacher sign-in* below). The page lists the
  submissions. Open one to mark each answer ✓ or ✗ (it starts from the automatic mark), add comments
  and a note, then **Save marks**.
- In the sheet, the *Scores* tab gets the work ID, a one-line answer summary, the marked score and
  the note. The *Exam answers* tab has one row per question, with the teacher's mark and comment.

- **Week 5** (`site/exam/week-5/`): "A memorable trip" (7 Dec), 36 questions, 35 minutes.
  Travel words, past simple vs past continuous, a short reading story (True/False/Not Given and one-word answers)
  and -ed sounds. No audio. https://sang-ute.github.io/ielts-bich-game/exam/week-5/

To add a new weekly exam, copy `site/exam/week-4/` and change `EXAM_ID`, `LESSON` and the questions.
The work and marking pages are shared (`site/exam/work.js`, styles in `site/exam/exam.css`), so saving answers
and marking work the same way on every page.

## The class script: scores and AI judge

The public site talks to one Google Apps Script ([`apps-script/Code.gs`](apps-script/Code.gs)),
attached to the class sheet **IELTS Practice Quest scores** in the IELTS_Bich Drive folder. It does two jobs:

1. **Scores.** Students type their first name once. Every finished activity, quick check and AI check
   adds a row to the sheet. The *By student* and *By activity* tabs summarise them.
   Game activities save only names and scores. Weekly exams also save the typed answers, so the
   teacher can mark them. Recordings and transcripts are never saved.
2. **AI judge.** When the script has an Anthropic API key, the speaking and writing tasks get a band
   estimate, fixes and a stronger version of the answer. The key stays in the script's private
   settings; the website never sees it. The script builds the judging prompt itself, so the
   endpoint only scores IELTS answers.

Without a key, the site falls back to the quick check (structure, length and key words).

### Set it up (once)

1. Open the sheet, then **Extensions > Apps Script**.
2. Replace the editor's contents with `apps-script/Code.gs` and save.
3. **Project Settings** (gear icon) > **Script properties** > add:

   | Property | Value |
   |---|---|
   | `ANTHROPIC_API_KEY` | A key from [console.anthropic.com](https://console.anthropic.com). Leave it out to keep only score tracking. |
   | `CLASS_CODE` | Optional. Students type it once before using the AI judge. |
   | `MODEL` | Optional. Default `claude-opus-5-5`. `claude-haiku-5-5` costs far less. |
   | `DAILY_LIMIT` | Optional. AI checks per day for the whole class. Default 300. |
   | `DEVICE_LIMIT` | Optional. AI checks per device every 6 hours. Default 40. |
   | `TEACHER_EMAIL` | Optional. The only Google account allowed on the teacher pages. Without it, the script uses cell B2 of the *Settings* tab. |
   | `GOOGLE_CLIENT_ID` | Optional. The OAuth client ID (below). Without it, the script uses cell B3 of the *Settings* tab. |

4. **Deploy > New deployment**, choose **Web app**, set *Execute as: Me* and *Who has access: Anyone*, then **Deploy**.
5. Allow access when Google asks. Because the script is your own and unverified, Google shows a warning; choose **Advanced > Go to project**.
6. Copy the **Web app URL** (it ends in `/exec`) into `site/config.js` as `scriptUrl`, then push.

After changing the code later, use **Deploy > Manage deployments > Edit > Version: New version**
so the same URL serves it. Changing script properties needs no redeploy.

### Cost

Each AI check is one request to the Anthropic API, billed to the key's account. With the default
model (Claude Opus 5.5, $4 / $20 per million input / output tokens) a check uses roughly 1,500
input and 1,000 output tokens, about **$0.03**. The daily limit caps spending at about $9 a day with
the defaults. Setting `MODEL` to `claude-haiku-5-5` ($0.10 / $0.50) brings a check under $0.01.

Students don't log in, so anyone with the site can use it. The class code, the daily limit and the
per-device limit keep that in check; delete stray rows in the sheet if needed.

## Edit the content

All questions are in [`site/content.js`](site/content.js). Each activity has a `kind`
(`mcq`, `fill`, `sort`, `match`, `order`, `speak` or `write`), and the file header
describes the fields. Push to `main` and GitHub Actions publishes the site.

## Run locally

Open `site/index.html` in a browser, or serve the folder:

```bash
npx serve site
```

Progress (XP, best scores, drafts) is also stored in the browser's `localStorage`.
