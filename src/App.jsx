import { useState } from "react";
import "./App.css";


const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    correctAnswer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    correctAnswer: 2
  },
  {
    question: "Which is not a JavaScript framework?",
    options: ["React", "Angular", "Vue", "Django"],
    correctAnswer: 3
  },
  {
    question: "Which hook is used for state in React?",
    options: ["useEffect", "useRef", "useState", "useContext"],
    correctAnswer: 2
  },
  {
    question: "React is developed by?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    correctAnswer: 1
  }
];

function App() {

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

 
  const checkAnswer = () => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };


  const goToNextQuestion = () => {
    checkAnswer();
    setSelectedOption(null);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };


  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div>
        <h2>Quiz Result</h2>
        <p>
          Score: {score} / {questions.length}
        </p>
        <button onClick={restartQuiz}>Restart Quiz</button>
      </div>
    );
  }


  return (
    <div>
      <h2>Quiz App</h2>

      <p>
        Question {currentQuestion + 1} of {questions.length}
      </p>

      <h4>{questions[currentQuestion].question}</h4>

      {questions[currentQuestion].options.map((option, index) => (
        <div key={index}>
          <label>
            <input
              type="radio"
              name="option"
              checked={selectedOption === index}
              onChange={() => setSelectedOption(index)}
            />
            {option}
          </label>
        </div>
      ))}

      <button
        onClick={goToNextQuestion}
        disabled={selectedOption === null}
      >
        Next
      </button>
    </div>
  );
}

export default App;
