# DevQuiz - JavaScript Quiz App

A dependency-free quiz app in vanilla JavaScript. The quiz logic lives in a separate, DOM-free engine that is fully unit-tested with Node's built-in `assert`.

## Screenshots

![Question](screenshots/question.png)

![Answer feedback](screenshots/answered.png)

## Features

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
