const questions = [
  {
    category: "Science",
    question: "What is the chemical symbol for gold?",
    choices: ["Ag", "Au", "Fe"],
    answer: "Au"
  },
  {
    category: "Geography",
    question: "Which planet is closest to the Sun?",
    choices: ["Venus", "Mercury", "Mars"],
    answer: "Mercury"
  },
  {
    category: "History",
    question: "In which year did the Titanic sink?",
    choices: ["1910", "1912", "1915"],
    answer: "1912"
  },
  {
    category: "Literature",
    question: "Who wrote 'Romeo and Juliet'?",
    choices: ["Charles Dickens", "Jane Austen", "William Shakespeare"],
    answer: "William Shakespeare"
  },
  {
    category: "Technology",
    question: "What does HTML stand for?",
    choices: [
      "HyperText Markup Language",
      "HighTech Machine Learning",
      "Hyperlink and Text Management"
    ],
    answer: "HyperText Markup Language"
  }
];

function getRandomQuestion(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

function getRandomComputerChoice(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

function getResults(question, choice) {
  if (question.answer === choice) {
    return "The computer's choice is correct!";
  } else {
    return`The computer's choice is wrong. The correct answer is: ${question.answer}`;
  }
}