import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
}

const Quiz2: React.FC = () => {
  const navigate = useNavigate();
  const [playerName, setPlayerName] = useState<string>("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  // Sample questions
  const questions: Question[] = [
    {
      id: 1,
      question:
        "Tunde has 10 mangoes and gives 1 to each of his 9 friends. How many mangoes does he have left?",
      options: ["a) 1 mango", "b) 0 mangoes", "c) 9 mangoes", "d) 10 mangoes"],
      correctAnswer: 0,
    },
    {
      id: 2,
      question:
        "You’re coding a program to check if a name, like 'Ada', reads the same forwards and backwards. Which name below is like that?",
      options: ["a) Chidi", "b) Bob", "c) Ngozi", "d) Temi"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question:
        "In a Lagos traffic jam, 5 cars are lined up. If each car moves forward 1 position, how many cars are still in traffic?",
      options: ["a) 0 cars", "b) 4 cars", "c) 5 cars", "d) 1 car"],
      correctAnswer: 2,
    },
    {
      id: 4,
      question:
        "Amaka wants to share 12 pieces of jollof rice equally among 3 friends. How many pieces does each friend get?",
      options: ["a) 3 pieces", "b) 4 pieces", "c) 5 pieces", "d) 6 pieces"],
      correctAnswer: 1,
    },
    {
      id: 5,
      question:
        "Your loop to print 'Hello Nigeria' 5 times only prints 4 times. What’s likely wrong?",
      options: [
        "a) The loop starts at 1 instead of 0.",
        "b) The loop condition stops at < 4 instead of <= 5.",
        "c) The print statement is missing.",
        "d) The loop increments by 2.",
      ],
      correctAnswer: 1,
    },
    {
      id: 6,
      question:
        "You’re coding a market app. You need to swap two items in a list: ['Yam', 'Fish']. What’s the result after swapping?",
      options: [
        "a) ['Fish', 'Yam']",
        "b) ['Yam', 'Fish']",
        "c) ['Fish', 'Fish']",
        "d) ['Yam', 'Yam']",
      ],
      correctAnswer: 0,
    },
    {
      id: 7,
      question:
        "In a list of numbers [2, 2, 5, 5, 7], which number appears only once?",
      options: ["a) 2", "b) 5", "c) 7", "d) None"],
      correctAnswer: 2,
    },
    {
      id: 8,
      question:
        "A bus from Abuja to Lagos takes 12 hours. If it leaves at 6:00 AM, what time does it arrive?",
      options: ["a) 6:00 PM", "b) 12:00 AM", "c) 6:00 AM", "d) 12:00 PM"],
      correctAnswer: 0,
    },
    {
      id: 9,
      question:
        "You’re coding a program to print 'Suya' for every even number from 1 to 6. How many times will 'Suya' print?",
      options: ["a) 2 times", "b) 3 times", "c) 4 times", "d) 6 times"],
      correctAnswer: 1,
    },
    {
      id: 10,
      question:
        "Chinwe has 3 coding classes: 9:00-10:00, 10:30-11:00, and 11:30-12:00. Do any classes overlap?",
      options: [
        "a) Yes, all overlap.",
        "b) Yes, the first two overlap.",
        "c) No, none overlap.",
        "d) Yes, the last two overlap.",
      ],
      correctAnswer: 2,
    },
  ];

  // Check if player name exists
  useEffect(() => {
    const name = localStorage.getItem("playerName");
    if (!name) {
      navigate("/");
    } else {
      setPlayerName(name);
      setQuizStarted(true);
    }
  }, [navigate]);

  const finishQuiz = () => {
    setQuizFinished(true);

    // Save to leaderboard
    const leaderboardEntry: LeaderboardEntry = {
      name: playerName,
      score: score,
      date: new Date().toISOString(),
    };

    const existingLeaderboard = localStorage.getItem("leaderboard");
    let leaderboard: LeaderboardEntry[] = [];

    if (existingLeaderboard) {
      leaderboard = JSON.parse(existingLeaderboard);
    }

    leaderboard.push(leaderboardEntry);

    // Sort by score (descending) and keep top 10
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 10);

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

    // Navigate to leaderboard after a short delay
    setTimeout(() => {
      navigate("/leaderboard");
    }, 2000);
  };

  // Timer logic
  useEffect(() => {
    if (!quizStarted || quizFinished || timeLeft === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          finishQuiz();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, quizStarted, quizFinished, finishQuiz]);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);

    if (answerIndex === questions[currentQuestionIndex].correctAnswer) {
      setScore((prevScore) => prevScore + 1);
    }
  };

  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setSelectedAnswer(null);
    } else {
      finishQuiz();
    }
  }, [currentQuestionIndex, questions.length]);

  if (!quizStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700">
        Loading...
      </div>
    );
  }

  if (quizFinished) {
    return (
      <div className="min-h-screen bg-blue-400 flex items-center justify-center p-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-12 max-w-lg w-full text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Quiz Completed!
          </h2>
          <p className="text-lg mb-2">
            Congratulations, <span className="font-semibold">{playerName}</span>
            !
          </p>
          <p className="text-lg mb-6">
            Your final score: <span className="font-semibold">{score}</span> /{" "}
            {questions.length}
          </p>
          <p className="text-gray-600">Redirecting to leaderboard...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-blue-400 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-12 max-w-3xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Question {currentQuestionIndex + 1} of {questions.length}
          </h2>
          <div className="space-x-6 text-gray-700 font-semibold">
            <span>Player: {playerName}</span>
            <span>Score: {score}</span>
          </div>
        </div>

        <div className="mb-6">
          <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-500 transition-all duration-1000 ease-linear"
              style={{ width: `${(timeLeft / 600) * 100}%` }}
            />
          </div>
          <span className="block mt-2 text-gray-700 font-medium">
            Time: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </span>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            {currentQuestion.question}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = index === currentQuestion.correctAnswer;
              const isSelected = index === selectedAnswer;
              let btnClass =
                "option-btn px-4 py-3 rounded-lg border text-left font-medium transition-colors duration-300 ";
              if (selectedAnswer !== null) {
                if (isCorrect) {
                  btnClass +=
                    "bg-green-200 border-green-500 text-green-800 cursor-default";
                } else if (isSelected && !isCorrect) {
                  btnClass +=
                    "bg-red-200 border-red-500 text-red-800 cursor-default";
                } else {
                  btnClass +=
                    "bg-white border-gray-300 text-gray-700 cursor-default";
                }
              } else {
                btnClass +=
                  "bg-white border-gray-300 text-gray-700 hover:bg-gray-100 cursor-pointer";
              }
              return (
                <button
                  key={index}
                  className={btnClass}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={selectedAnswer !== null}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {selectedAnswer !== null && (
          <button
            className="next-btn bg-blue-400 text-white font-bold py-3 px-6 rounded-lg  transition-colors duration-300"
            onClick={handleNextQuestion}
          >
            {currentQuestionIndex < questions.length - 1
              ? "Next Question"
              : "Finish Quiz"}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz2;
