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

  return { Quiz };
});
