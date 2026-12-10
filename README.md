# WORLD KNOWLEDGE — populated textbook and quiz release

## Content included in this release
- **42 learning collections** covering world knowledge and academic subjects/courses.
- **252 readable introductory chapters** (six per collection).
- **1,008 practice questions** (six per collection for each of four year levels).
- Every quiz question has four choices, an answer key, and an explanation.
- Chapter learning objectives, lesson sections, key terms, and review questions.
- Reader chapter navigation, local completion marking, quiz scoring, search, bookmarks, and offline caching.

## Important
This is a real populated starter library, not a blank template. However, the current question bank is **6 questions per collection/year, not 1,000**. The app displays the actual count and identifies 1,000 as the target. Expanding every one of the 42 collections to 1,000 per year requires 168,000 questions; those must be created, reviewed, and tested in batches. Do not treat generated practice questions as official board examinations or accredited course assessments.

The chapters are introductory learning material and study notes, not complete university textbooks or official syllabi. For deeper academic study, each chapter should be expanded with worked examples, exercises, diagrams, and references to authoritative/openly licensed textbooks. Medical, legal, engineering, aviation, and other professional content requires expert review before real-world use.

## Project structure
- `index.html` — mobile interface
- `app.js` — reader, quiz engine, search and progress
- `data/textbooks.json` — chapter content for all collections
- `data/quiz-banks.json` — quiz questions by collection and year
- `sw.js` — offline cache
- `manifest.webmanifest` — installable PWA metadata

## Install on Android
Upload all project files and folders to the root of the GitHub repository on `main`. Enable GitHub Pages using `main` and `/(root)`. Open the HTTPS Pages URL in Chrome, choose **Add to Home screen / Install app**, and open it once online before testing offline.

This is a Progressive Web App, not an APK/AAB. A separate Android packaging/build process, app icons, privacy policy, testing, and Play Console setup are still required. Payment processing is not included.
