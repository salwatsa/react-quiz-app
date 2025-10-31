import React from "react";
import { Clock } from "lucide-react";

const Question = ({
  questionData,
  timeLeft,
  currentIndex,
  selectedAnswer,
  totalQuestions,
  onAnswerSelect,
  onNextQuestion,
  questionsAnswered,
}) => {
  const hasAnswered = selectedAnswer !== null;

  const getButtonClass = (answerText) => {
    if (!hasAnswered) {
      return "border-gray-400 hover:bg-gray-100";
    }

    const isCorrect = answerText === questionData.correctAnswer;
    const isSelected = answerText === selectedAnswer;

    if (isCorrect) {
      return "bg-green-100 border-green-300 text-green-600 font-semibold";
    }

    if (isSelected && !isCorrect) {
      return "bg-red-100 border-red-300 text-red-600 font-semibold";
    }

    return "bg-gray-100 border-gray-300 opacity-60";
  };

  const progressPercentage = (questionsAnswered / totalQuestions) * 100;
  const formattedTime = `${Math.floor(timeLeft / 60)}:${(
    "0" +
    (timeLeft % 60)
  ).slice(-2)}`;

  return (
    <div className=" bg-white p-10 rounded-2xl shadow-lg w-full sm:w-250">
      <div className="flex flex-row gap-5">
        
        {/* Progress Bar */}
        <div className="w-full">
          <p className="font-semibold">
            Question {currentIndex + 1} of {totalQuestions}
          </p>
          <div className="bg-gray-200 h-3 mt-2 rounded-lg 3">
            <div
              className="bg-linear-to-r from-[#90dd94] to-[#628a6a] h-3 rounded-lg shadow-lg transition-all ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Timer */}
        <div className="ml-2 mt-3 flex items-center justify-center w-20">
          <Clock size={20} />
          <p className="ms-2 font-semibold text-xl w-10">{formattedTime}</p>
        </div>
      </div>

      {/* Question */}
      <div className="mt-12">
        <h1 className="text-xl font-medium">{questionData.question}</h1>

        {/* button answer */}
        <div className="mt-8">
          {questionData.answers.map((ans, key) => {
            return (
              <button
                key={key}
                className={`p-4 border border-gray-400 rounded-md mt-3 w-full ${getButtonClass(
                  ans
                )}`}
                onClick={() => onAnswerSelect(ans)}
                disabled={hasAnswered}
              >
                {ans}
              </button>
            );
          })}
        </div>

        {/* Next */}
        <div className="flex justify-end">
          <button
            onClick={onNextQuestion}
            disabled={!hasAnswered}
            className=" mt-5 w-50 py-2.5 rounded-lg bg-linear-to-r from-[#709277] to-[#4C6A52] hover:bg-linear-to-r hover:from-[#46634c] hover:to-[#324d37] text-white font-medium disabled:bg-gray-300 disabled:opacity-50"
          >
            {questionsAnswered < 5 ? <span>Next</span> : <span>Submit</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Question;
