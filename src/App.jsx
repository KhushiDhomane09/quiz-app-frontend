import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "Which annotation is used to create a REST controller in Spring Boot?",
    options: [
      "@Controller",
      "@RestController",
      "@Service",
      "@Component"
    ],
    correctAnswer: 1
  },
  {
    question: "Which file is used to configure dependencies in a Spring Boot project?",
    options: [
      "application.properties",
      "pom.xml",
      "config.yml",
      "web.xml"
    ],
    correctAnswer: 1
  },
  {
    question: "Which keyword is used to inherit a class in Java?",
    options: [
      "this",
      "implements",
      "extends",
      "super"
    ],
    correctAnswer: 2
  },
  {
    question: "Which annotation is used for dependency injection in Spring?",
    options: [
      "@Inject",
      "@Autowired",
      "@Bean",
      "@Configuration"
    ],
    correctAnswer: 1
  },
  {
    question: "Which HTTP method is generally used to fetch data?",
    options: [
      "POST",
      "PUT",
      "DELETE",
      "GET"
    ],
    correctAnswer: 3
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
  };

return (
  <div className="app-wrapper">
    <div className="quiz-container">
      {!showResult ? (
        <>
        <h1>Quiz App</h1>
          <h2 className="question-count">
            Question {currentQuestion + 1} / {questions.length}
          </h2>

          <h3 className="question-text">
            {questions[currentQuestion].question}
          </h3>

          {questions[currentQuestion].options.map((option, index) => (
            <label
              key={index}
              className={`option ${
                selectedOption === index ? "selected" : ""
              }`}
            >
              <input
                type="radio"
                name="option"
                checked={selectedOption === index}
                onChange={() => setSelectedOption(index)}
              />
              {option}
            </label>
          ))}

          <button onClick={handleNext} disabled={selectedOption === null}>
            Next
          </button>
        </>
      ) : (
        <>
          <h2>Quiz Completed 🎉</h2>
          <p className="score-text">
            Your Score: <strong>{score}</strong> / {questions.length}
          </p>
          <button onClick={handleRestart}>Restart Quiz</button>
        </>
      )}
    </div>
  </div>
);

}

export default App;
