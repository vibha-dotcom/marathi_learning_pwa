# माझी भाषा · Majhi Bhasha

A Duolingo-style Marathi learning game that works offline and installs like an app on phones and computers. Built with Claude as a demo project.

[Live demo]([https://YOUR-USERNAME.github.io/marathi-learning-pwa/](https://vibha-dotcom.github.io/marathi_learning_pwa/))

<img width="444" height="434" alt="image" src="https://github.com/user-attachments/assets/32bcb9cc-2914-42c0-a00e-7286ffc90732" />
<img width="439" height="448" alt="image" src="https://github.com/user-attachments/assets/aef6f64d-9f2b-4e7a-ac9a-1dcc5d1f795f" />
<!-- Add 2-3 screenshots here: the level path, a lesson, the finish screen -->

## Why I built it
My parents' first language is Marathi, and Duolingo doesn't offer it. I wanted a way for me and my sister to practice reading and speaking in short sessions anywhere, even without internet.

## What's in the demo
- A winding level path with 19 levels that unlock one at a time
- The full Devanagari alphabet: 15 vowels and 38 consonants, taught between word levels
- Letter + sign levels that teach how vowel signs change a consonant (क + ◌ा = का)
- First words and sentences: greetings, food, family, animals, transport, feelings
- Exercises: multiple choice, listen and tap, sound matching, sentence building
- Rewards: stars, combo streaks, XP, ranks, confetti, daily streak
- Works offline once installed

## Install it as an app
Open the live demo link first.

| Device | Steps |
| --- | --- |
| iPhone / iPad | Safari → Share → **Add to Home Screen** |
| Android | Chrome → menu → **Install app** |
| Windows | Edge or Chrome → install icon in the address bar (or menu → **Apps → Install this site as an app**) |
| Mac | Chrome or Edge → install icon in the address bar. Safari 17+: **File → Add to Dock** |

Open the app once while online so it can save the fonts and files for offline use.

## Run it locally
Service workers need a web server (opening the file directly won't enable offline mode):
```
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## How it was built
Designed and iterated in conversation with Claude. I set the learning goals and level structure, supplied the alphabet charts, and directed the design; Claude generated and refined the code. The alphabet content comes from reference charts, and the vocabulary and sentences are being reviewed by native speakers.

## Content notes
This is a beginner demo. Marathi vocabulary, spellings, and pronunciation hints should be checked by a native speaker before relying on them. Voice playback uses the device's built-in text-to-speech, which needs a Marathi voice installed.

## Roadmap
- Numbers, essential phrases, and the retroflex ळ sound
- Grammar levels (three genders, word order, endings)
- Conversation levels and spaced review
- Content moved into a data file with a source and review status for each item

## Tech
HTML, CSS, vanilla JavaScript, web app manifest, service worker. No build step.

## License
MIT
