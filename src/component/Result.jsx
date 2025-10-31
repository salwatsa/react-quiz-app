import React from "react";
import { Trophy } from "lucide-react";

const Result = ({ score, totalQuestions, questionsAnswered, onReset }) => {
  return (
    <div className=" bg-white p-10 rounded-2xl shadow-lg w-full sm:w-250">
      <div className="flex justify-center my-6">
        <div className="bg-green-100  rounded-full w-fit p-6">
          <Trophy color="#356e3c" size={50} />
        </div>
      </div>
      <h1 className="text-center text-4xl font-bold text-[#364e3a]">
        Quiz Complete!
      </h1>
      <p className="text-center text-xl mt-2 text-slate-500">
        Every question is a seed for new knowledge. Thanks for growing your mind
        with us today.
      </p>

      <div className="flex justify-center items-center align-middle">
        <h1 className="text-center text-2xl font-semibold text-green-900 mt-8">
          Your Score:
        </h1>
        <span className="mb-1 text-5xl font-semibold text-green-900 mt-8 ms-4">
          {((score / totalQuestions) * 100).toFixed(0)}%
        </span>
      </div>

      <div className="flex gap-4 mt-12">
        <div className="bg-blue-100 rounded-lg text-blue-800 h-25 w-full p-5 text-center items-center font-bold">
          <p className="text-3xl mb-2">
            {questionsAnswered}/{totalQuestions}
          </p>
          <p>Question Answered</p>
        </div>
        <div className="bg-green-100 rounded-lg text-green-800 h-25 w-full p-5 text-center items-center font-bold">
          <p className="text-3xl mb-2">
            {score}/{totalQuestions}
          </p>
          <p>Question Correct</p>
        </div>
        <div className="bg-red-100 rounded-lg text-red-800 h-25 w-full p-5 text-center items-center font-bold">
          <p className="text-3xl mb-2">
            {questionsAnswered - score}/{totalQuestions}
          </p>
          <p>Question Incorrect</p>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onReset}
          className="items-center mt-10 w-1/3 py-2.5 rounded-xl bg-linear-to-r from-[#709277] to-[#4C6A52] hover:bg-linear-to-r hover:from-[#46634c] hover:to-[#324d37] text-white font-medium text-xl"
        >
          Take a New Quiz
        </button>
      </div>
    </div>
  );
};

export default Result;
