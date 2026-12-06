# DevQuiz - JavaScript Quiz App

**Live demo:** [https://ryadlagdim.github.io/quiz-app-js/](https://ryadlagdim.github.io/quiz-app-js/)

A dependency-free quiz app in vanilla JavaScript. The quiz logic lives in a separate, DOM-free engine that is fully unit-tested with Node's built-in `assert`.

## Screenshots

![Start screen](screenshots/start.png)

![Question with timer](screenshots/app.png)

![Results](screenshots/result.png)

Responsive from 375px phones to wide desktops:

<img src="screenshots/mobile.png" alt="Mobile view" width="260">

## Features

- Pick a topic (All, Web, Programming, Databases); questions and answer order are shuffled every run
- Optional 15 second timer per question; running out of time counts as wrong and shows the right answer
- Best score per topic is remembered in localStorage (handles blocked or corrupt storage)
- 10 built-in questions across Web, Programming and Databases
- Progress bar, category badge and instant right/wrong feedback
- Score summary with a grade band (Excellent / Good / Fair / Keep practicing)
- Clean separation: `quizEngine.js` (logic) vs `app.js` (DOM) - the engine is testable without a browser
- No frameworks, no build step: open `index.html` and play

## Run

Open `index.html` in a browser. That's it.

## Tests

```bash
node tests/engine.test.js    # or: npm test
```

Covers input validation, scoring, grade bands, progression and the integrity of the bundled question bank.

## Structure

```
index.html          # the page
styles.css          # dark theme
src/questions.js    # question bank (UMD: browser + Node)
src/quizEngine.js   # Quiz class: pure logic (UMD)
src/app.js          # DOM rendering
tests/engine.test.js
```
