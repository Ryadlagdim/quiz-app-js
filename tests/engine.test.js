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

const E = require("../src/quizEngine.js");

test("filterByCategory keeps only the chosen category", () => {
  const web = E.filterByCategory(QUESTIONS, "Web");
  assert.ok(web.length > 0 && web.every((q) => q.category === "Web"));
  assert.strictEqual(E.filterByCategory(QUESTIONS, "all").length, QUESTIONS.length);
});

test("shuffleQuestions keeps every answer pointing at the same choice text", () => {
  let seed = 7;
  const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const shuffled = E.shuffleQuestions(QUESTIONS, rng);
  assert.strictEqual(shuffled.length, QUESTIONS.length);
  for (const q of shuffled) {
    const orig = QUESTIONS.find((o) => o.text === q.text);
    assert.strictEqual(q.choices[q.answer], orig.choices[orig.answer]);
    assert.deepStrictEqual([...q.choices].sort(), [...orig.choices].sort());
  }
  new E.Quiz(shuffled);
});

test("shuffleQuestions does not mutate the original bank", () => {
  const before = JSON.stringify(QUESTIONS);
  E.shuffleQuestions(QUESTIONS);
  assert.strictEqual(JSON.stringify(QUESTIONS), before);
});

test("a timed-out question (-1) counts as wrong and advances", () => {
  const q = new Quiz(sample);
  assert.strictEqual(q.answer(-1), false);
  assert.strictEqual(q.index, 1);
});

test("best scores keep the maximum and survive corrupt storage", () => {
  let b = E.updateBest({}, "Web", 60);
  b = E.updateBest(b, "Web", 40);
  assert.strictEqual(b.Web, 60);
  assert.deepStrictEqual(E.parseBest("garbage"), {});
  assert.deepStrictEqual(E.parseBest('{"Web":50,"x":"no","y":500}'), { Web: 50 });
});

console.log(`\n${passed} tests passed`);
