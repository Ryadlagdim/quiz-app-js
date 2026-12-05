/* Browser glue: renders the quiz into the DOM using the QuizEngine. */
(function () {
  "use strict";
  const { Quiz } = window.QuizEngine;
  const quiz = new Quiz(window.QUESTIONS);

  const el = {
    category: document.getElementById("category"),
    progress: document.getElementById("progress"),
    bar: document.getElementById("bar-fill"),
    question: document.getElementById("question"),
    choices: document.getElementById("choices"),
    feedback: document.getElementById("feedback"),
    card: document.getElementById("quiz-card"),
    result: document.getElementById("result-card"),
    scoreText: document.getElementById("score-text"),
    gradeText: document.getElementById("grade-text"),
    restart: document.getElementById("restart"),
  };

  function renderQuestion() {
    const q = quiz.current;
    const p = quiz.progress;
    el.category.textContent = q.category;
    el.progress.textContent = `Question ${p.current} of ${p.total}`;
    el.bar.style.width = `${((p.current - 1) / p.total) * 100}%`;
    el.question.textContent = q.text;
    el.feedback.textContent = "";
    el.choices.innerHTML = "";
    q.choices.forEach((choice, i) => {
      const btn = document.createElement("button");
      btn.className = "choice";
      btn.textContent = choice;
      btn.addEventListener("click", () => pick(i, btn));
      el.choices.appendChild(btn);
    });
  }

  function pick(i, btn) {
    const correct = quiz.answer(i);
    btn.classList.add(correct ? "correct" : "wrong");
    if (!correct) {
      el.choices.children[quiz.answers[quiz.answers.length - 1].choiceIndex];
      const rightIndex = quiz.answers[quiz.answers.length - 1].correct
        ? i
        : quiz.questions[quiz.index - 1].answer;
      el.choices.children[rightIndex].classList.add("correct");
    }
    el.feedback.textContent = correct ? "Correct!" : "Wrong.";
    for (const b of el.choices.children) b.disabled = true;
    setTimeout(() => (quiz.isFinished ? renderResult() : renderQuestion()), 900);
  }

  function renderResult() {
    const r = quiz.result;
    el.card.classList.add("hidden");
    el.result.classList.remove("hidden");
    el.scoreText.textContent = `${r.score} / ${r.total} (${r.percent}%)`;
    el.gradeText.textContent = r.grade;
  }

  el.restart.addEventListener("click", () => window.location.reload());
  renderQuestion();
})();
