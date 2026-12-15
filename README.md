# WordSprout

WordSprout is a static reading playground for children aged five to six who already read simple words and sentences. The activity cards open short, replayable lessons. The home screen remembers the last unfinished lesson and offers the next skill in the suggested sequence.

## Run locally

From the repository root, run `python -m http.server 8765` and open [localhost:8765](http://localhost:8765/). Any static HTTP server works. The browser loads the lesson and illustration files as JavaScript modules.

## Deploy to GitHub Pages

The included workflow publishes the static files on pushes to `main`. To set up a fork, choose **GitHub Actions** in **Settings → Pages**, then run **Deploy WordSprout to GitHub Pages** in **Actions** or push to `main`. The relative asset paths and hash routes work from the published project URL. No build step, dependencies, backend or project secrets are required.

Progress, review history and the sound preference are saved in browser storage for that site. Pronunciation uses the browser’s speech synthesis and prefers a local English voice. Available voices and accents vary by browser and device. The app works with sound turned off. Illustrations and fonts are bundled locally, and motion respects the device’s reduced-motion preference. Font licenses are included in `assets/`.

## Learning design

`content.js` contains each activity, its lessons and the recommended sequence. The sequence begins with common consonant sounds, then introduces blends, digraphs, final e and other vowel patterns. Later lessons cover sound changes, exceptions, syllables, meaningful word parts and reading in context. Alphabet and short-vowel review are optional. All activities are open from the start.

`rulebook.js` holds the separate Reading Rules section. It groups 47 common spelling and reading clues into browsable sections. Each card shows the clue, examples and likely surprises. Tapping examples reads them aloud. Keep both C sounds and both G sounds together in one card each.

Lessons move between visible reading rules, explicit examples, tactile word work, new words and connected reading. Rule cards show spelling clues beside example words and identify common surprises. Children can read aloud, listen and reread at their own pace. Stories include recall and inference questions. Practice Playground draws from patterns the child has attempted, prioritising those that caused trouble. Stars record lesson completion.

Curriculum references include [UFLI Foundations](https://ufli.education.ufl.edu/foundations/) and the [What Works Clearinghouse foundational reading skills practice guide](https://ies.ed.gov/ncee/wwc/practiceguide/21). The lesson content and illustrations are original.

The hero uses gentle pointer response, staggered shape movement and a clear text hierarchy inspired by the live [Inkling reference](https://thinkingmachines.ai/inkling/). Learning animations show specific changes, such as adding a final e, snapping a tile into place or fading a quiet letter.
