import React, { useEffect, useState } from "react";
import Question from "./Question";
import Result from "./Result";
import QuizStart from "./QuizStart";
import useLocalStorage from "../hooks/useLocalStorage";

const INITIAL_TIME = 90;

const Quiz = () => {
  // Kondisi Quiz ->  start, active, result
  const [quizState, setQuizState] = useLocalStorage("quizState", "start");

  const [questions, setQuestions] = useLocalStorage("quizQuestions", []);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useLocalStorage(
    "quizCurrentIndex",
    0
  );
  const [score, setScore] = useLocalStorage("quizScore", 0);
  const [selectedAnswer, setSelectedAnswer] = useLocalStorage(
    "quizSelectedAnswer",
    null
  );
  const [questionsAnswered, setQuestionsAnswered] = useLocalStorage(
    "quizQuestionsAnswered",
    0
  );
  const [timeLeft, setTimeLeft] = useLocalStorage("quizTimeLeft", INITIAL_TIME);

  const [loading, setLoading] = useState(false);

  // Fetch Question data
  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://opentdb.com/api.php?amount=6&category=27&difficulty=easy&type=multiple"
      );
      const data = await response.json();
      console.log(data);

      // format data
      const formattedQuestions = data.results.map((ques) => ({
        question: ques.question,
        answers: [...ques.incorrect_answers, ques.correct_answer].sort(
          () => Math.random() - 0.5
        ),
        correctAnswer: ques.correct_answer,
      }));

      setQuestions(formattedQuestions);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // Fetch Data
  useEffect(() => {
    if (questions.length === 0) {
      fetchQuestions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Timer
  useEffect(() => {
    if (quizState !== "active") {
      return;
    }

    if (timeLeft <= 0) {
      setQuizState("result");
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizState, timeLeft]);

  // Loading
  if (loading) {
    return (
      <div className="flex items-center justify-center text-white min-h-screen font-semibold bg-linear-to-br from-[#9bb19e] to-[#9fbda3]">
        <p>Loading...</p>
      </div>
    );
  }

  const handleReset = () => {
    setQuizState("start");
    setCurrentQuestionIndex(0);
    setScore(0);
    setTimeLeft(INITIAL_TIME);
    setSelectedAnswer(null);
    setQuestionsAnswered(0);
    fetchQuestions();
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const nextQuestionIndex = currentQuestionIndex + 1;
    if (nextQuestionIndex < questions.length) {
      setCurrentQuestionIndex(nextQuestionIndex);
    } else {
      setQuizState("result");
    }

    setSelectedAnswer(null);
  };

  const handleSelectedAnswer = (ans) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(ans);
    setQuestionsAnswered(questionsAnswered + 1);

    if (ans === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-[#9bb19e] to-[#9fbda3]">
      {quizState === "start" && (
        <QuizStart
          totalQuestions={questions.length}
          onStartQuiz={() => setQuizState("active")}
        />
      )}

      {quizState === "active" && (
        <Question
          questionData={questions[currentQuestionIndex]}
          timeLeft={timeLeft}
          currentIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={handleSelectedAnswer}
          onNextQuestion={handleNext}
          questionsAnswered={questionsAnswered}
        />
      )}

      {quizState === "result" && (
        <Result
          score={score}
          totalQuestions={questions.length}
          questionsAnswered={questionsAnswered}
          onReset={handleReset}
        />
      )}
    </div>
  );
};

export default Quiz;
