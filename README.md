# Mandarin Steps · 好好学习 天天向上

A Mandarin learning website with English and Latin American Spanish explanations, covering pinyin, characters, writing practice, and everyday lessons.

**[Open the website](https://greytailang.github.io/hanzi/)**

## Pronunciation: work in progress

Audio coverage and teaching quality are still being improved. The site is not yet a complete set of independently recorded pronunciation lessons.

- Human recordings currently cover the 75 pinyin example buttons, five tone examples, and 250 textbook characters. These use complete syllable recordings matched by pronunciation and tone; they are not separate recordings of every character.
- Independent teaching recordings for initials and finals are incomplete. The previous recordings cropped from whole syllables have been disabled; missing sounds are not silently replaced with cropped or synthesized audio.
- Some course words, sentences, and dialogues still use older recordings or device-generated speech. These have not all been replaced with human teaching recordings.
- The current human recordings come from Taiwan's CNS11643 collection and reflect Taiwan Mandarin. Individual readings and teaching suitability still need further review; full Mainland Putonghua teaching coverage is not claimed. Pinyin examples play at the original recorded speed.

See [audio sources and licensing](dist/HUMAN-AUDIO-SOURCES.txt) for attribution and usage terms.

## Learning progress

You can use the learning features without signing in. Progress is saved in your browser; optional Google sign-in supports account synchronization through Firebase. Account and backup controls are available from the sign-in button or profile avatar.

## Run locally

The static website is in `dist/`. Restore the bundled media before previewing:

```sh
cat media/hanzi-media-* | tar -xz -C dist
cat media/human-speech-* | tar -xz -C dist
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/. To run the content and application checks:

```sh
node scripts/check-book-learning.mjs
```

## Deployment

GitHub Pages is deployed by the **Deploy Mandarin Steps** workflow. In repository **Settings → Pages**, use **GitHub Actions** as the source.
