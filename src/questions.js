/* Question bank. Each question: text, choices, answer (index), category. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.QUESTIONS = factory();
})(typeof self !== "undefined" ? self : this, function () {
  return [
    {
      category: "Web",
      text: "What does CSS stand for?",
      choices: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Coded Style Sheets"],
      answer: 1,
    },
    {
      category: "Web",
      text: "Which HTML tag is used to include JavaScript?",
      choices: ["<js>", "<javascript>", "<script>", "<code>"],
      answer: 2,
    },
    {
      category: "Programming",
      text: "Which of these is NOT a primitive type in JavaScript?",
      choices: ["string", "boolean", "array", "undefined"],
      answer: 2,
    },
    {
      category: "Programming",
      text: "What does 'OOP' stand for?",
      choices: ["Object-Oriented Programming", "Open Order Protocol", "Operational Object Process", "Oriented Operational Programming"],
      answer: 0,
    },
    {
      category: "Databases",
      text: "Which SQL keyword retrieves rows from a table?",
      choices: ["GET", "FETCH", "SELECT", "SHOW"],
      answer: 2,
    },
    {
      category: "Databases",
      text: "A PRIMARY KEY must be...",
      choices: ["a number", "unique and not null", "encrypted", "auto-incremented"],
      answer: 1,
    },
    {
      category: "Web",
      text: "Which method converts a JSON string into a JavaScript object?",
      choices: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "Object.fromJSON()"],
      answer: 1,
    },
    {
      category: "Programming",
      text: "In Python, which keyword defines a function?",
      choices: ["function", "func", "def", "lambda"],
      answer: 2,
    },
    {
      category: "Databases",
      text: "Which JOIN returns only rows that match in both tables?",
      choices: ["LEFT JOIN", "FULL JOIN", "INNER JOIN", "CROSS JOIN"],
      answer: 2,
    },
    {
      category: "Web",
      text: "What does HTTP status 404 mean?",
      choices: ["Server error", "Not found", "Unauthorized", "Redirect"],
      answer: 1,
    },
  ];
});
