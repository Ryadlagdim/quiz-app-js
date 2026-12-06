/* Quiz engine: pure logic, no DOM. Used by the browser app and by the tests. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.QuizEngine = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  class Quiz {
    constructor(questions) {
      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error("Quiz needs a non-empty question list");
      }
      for (const q of questions) {
        if (!q.text || !Array.isArray(q.choices) || q.choices.length < 2) {
          throw new Error("Each question needs text and at least two choices");
        }
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) {
          throw new Error("Answer index out of range for question: " + q.text);
        }
      }
      this.questions = questions;
      this.index = 0;
      this.score = 0;
      this.answers = [];
    }

    get current() {
      return this.questions[this.index];
    }

    get isFinished() {
      return this.index >= this.questions.length;
    }

    get progress() {
      return { current: Math.min(this.index + 1, this.questions.length), total: this.questions.length };
    }

    /* Record an answer (choice index). Returns true when correct. */
    answer(choiceIndex) {
      if (this.isFinished) throw new Error("Quiz is finished");
      const correct = choiceIndex === this.current.answer;
      if (correct) this.score += 1;
      this.answers.push({ question: this.current.text, choiceIndex, correct });
      this.index += 1;
      return correct;
    }

    get result() {
      const total = this.questions.length;
      const percent = Math.round((this.score / total) * 100);
      let grade;
      if (percent >= 90) grade = "Excellent";
      else if (percent >= 70) grade = "Good";
      else if (percent >= 50) grade = "Fair";
      else grade = "Keep practicing";
      return { score: this.score, total, percent, grade };
    }
  }

  /* Questions for one category ("all" keeps everything). */
  function filterByCategory(questions, category) {
    if (!category || category === "all") return questions.slice();
    return questions.filter((q) => q.category === category);
  }

  /* Shuffle question order and each question's choices; answer index is remapped.
     rng is injectable so tests are deterministic. */
  function shuffleQuestions(questions, rng = Math.random) {
    const shuffle = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    return shuffle(questions).map((q) => {
      const order = shuffle(q.choices.map((_, i) => i));
      return { ...q, choices: order.map((i) => q.choices[i]), answer: order.indexOf(q.answer) };
    });
  }

  /* Keep the best percent per category; returns a new object. */
  function updateBest(best, category, percent) {
    const key = category || "all";
    const prev = best && Number.isFinite(best[key]) ? best[key] : -1;
    return { ...(best || {}), [key]: Math.max(prev, percent) };
  }

  function parseBest(json) {
    try {
      const v = JSON.parse(json || "{}");
      if (!v || typeof v !== "object" || Array.isArray(v)) return {};
      const out = {};
      for (const [k, n] of Object.entries(v)) if (Number.isFinite(n) && n >= 0 && n <= 100) out[k] = n;
      return out;
    } catch (e) {
      return {};
    }
  }

  return { Quiz, filterByCategory, shuffleQuestions, updateBest, parseBest };
});
