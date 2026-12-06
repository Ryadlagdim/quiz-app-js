/* Browser glue: renders the quiz into the DOM using the QuizEngine. */
(function () {
  "use strict";
  const E = window.QuizEngine;
  const { Quiz } = E;
  const SECONDS = 15;
  let quiz = null;
  let category = "all";
  let timerId = null;
  let left = SECONDS;
  const storage = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  let best = E.parseBest(storage.get("devquiz-best"));

  const el = {
    category: document.getElementById("category"),
    startCard: document.getElementById("start-card"),
    select: document.getElementById("category-select"),
    timerOn: document.getElementById("timer-on"),
    timer: document.getElementById("timer"),
    start: document.getElementById("start"),
    best: document.getElementById("best"),
    bestResult: document.getElementById("best-result"),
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
    startTimer();
  }

  function stopTimer() { clearInterval(timerId); timerId = null; }

  function startTimer() {
    stopTimer();
    el.timer.textContent = "";
    if (!el.timerOn.checked) return;
    left = SECONDS;
    el.timer.textContent = `${left}s`;
    timerId = setInterval(() => {
      left -= 1;
      el.timer.textContent = `${left}s`;
      el.timer.classList.toggle("low", left <= 5);
      if (left <= 0) pick(-1, null);
    }, 1000);
  }

  function pick(i, btn) {
    if (quiz.isFinished) return;
    stopTimer();
    const rightIndex = quiz.current.answer;
    const correct = quiz.answer(i);
    if (btn) btn.classList.add(correct ? "correct" : "wrong");
    el.choices.children[rightIndex].classList.add("correct");
    el.feedback.textContent = correct ? "Correct!" : i === -1 ? "Time is up." : "Wrong.";
    for (const b of el.choices.children) b.disabled = true;
    setTimeout(() => (quiz.isFinished ? renderResult() : renderQuestion()), 900);
  }

  function renderResult() {
    const r = quiz.result;
    el.card.classList.add("hidden");
    el.result.classList.remove("hidden");
    el.scoreText.textContent = `${r.score} / ${r.total} (${r.percent}%)`;
    el.gradeText.textContent = r.grade;
    const prev = best[category];
    best = E.updateBest(best, category, r.percent);
    storage.set("devquiz-best", JSON.stringify(best));
    el.bestResult.textContent = prev === undefined ? "First try for this topic." : `Previous best: ${prev}%`;
  }

  function showBest() {
    const b = best[el.select.value];
    el.best.textContent = b === undefined ? "No score yet for this topic." : `Your best: ${b}%`;
  }

  const cats = ["all", ...new Set(window.QUESTIONS.map((q) => q.category))];
  for (const c of cats) {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c === "all" ? "All topics" : c;
    el.select.appendChild(o);
  }
  el.select.addEventListener("change", showBest);
  showBest();

  el.start.addEventListener("click", () => {
    category = el.select.value;
    const pool = E.filterByCategory(window.QUESTIONS, category);
    quiz = new Quiz(E.shuffleQuestions(pool));
    el.startCard.classList.add("hidden");
    el.card.classList.remove("hidden");
    renderQuestion();
  });

  el.restart.addEventListener("click", () => {
    el.result.classList.add("hidden");
    el.startCard.classList.remove("hidden");
    showBest();
  });
})();
