/* Run with: node tests/engine.test.js */
const assert = require("assert");
const { Quiz } = require("../src/quizEngine.js");
const QUESTIONS = require("../src/questions.js");

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log("ok -", name);
  } catch (err) {
    console.error("FAIL -", name);
    console.error(err.message);
    process.exitCode = 1;
  }
}

const sample = [
  { text: "Q1", choices: ["a", "b"], answer: 0 },
  { text: "Q2", choices: ["a", "b"], answer: 1 },
];

test("rejects invalid question sets", () => {
  assert.throws(() => new Quiz([]));
  assert.throws(() => new Quiz([{ text: "x", choices: ["a"], answer: 0 }]));
  assert.throws(() => new Quiz([{ text: "x", choices: ["a", "b"], answer: 5 }]));
});

test("scoring and progression", () => {
  const quiz = new Quiz(sample);
  assert.strictEqual(quiz.answer(0), true);
  assert.strictEqual(quiz.answer(0), false);
  assert.strictEqual(quiz.score, 1);
  assert.ok(quiz.isFinished);
  assert.deepStrictEqual(quiz.result, {
    score: 1, total: 2, percent: 50, grade: "Fair",
  });
});

test("answering after the end throws", () => {
  const quiz = new Quiz(sample);
  quiz.answer(0);
  quiz.answer(1);
  assert.throws(() => quiz.answer(0));
});

test("grades map to percent bands", () => {
  const ten = Array.from({ length: 10 }, (_, i) => ({
    text: "q" + i, choices: ["a", "b"], answer: 0,
  }));
  const quiz = new Quiz(ten);
  for (let i = 0; i < 9; i++) quiz.answer(0);
  quiz.answer(1);
  assert.strictEqual(quiz.result.grade, "Excellent");
});

test("bundled question bank is valid", () => {
  const quiz = new Quiz(QUESTIONS);
  assert.strictEqual(quiz.progress.total, QUESTIONS.length);
  while (!quiz.isFinished) quiz.answer(0);
  assert.strictEqual(quiz.result.total, QUESTIONS.length);
});

console.log(`\n${passed} tests passed`);
