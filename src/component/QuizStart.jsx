import React from "react";
import { NotebookPen } from "lucide-react";

const QuizStart = ({ totalQuestions, onStartQuiz }) => {
  return (
    <div className=" bg-white p-10 rounded-2xl shadow-lg w-full sm:w-250">
      <div className="flex justify-center my-6">
        <div className="bg-green-100  rounded-full w-fit p-6">
          <NotebookPen color="#356e3c" size={50} />
        </div>
      </div>
      <h1 className="text-center text-4xl font-bold text-[#364e3a] mt-9">
        Your Challenge Awaits
      </h1>
      <p className="text-center text-xl mt-2 text-slate-500">
        Are You Ready? Take a deep breath, focus, and let's see what you've
        learned.
      </p>

      <div className="flex gap-4 mt-12">
        <div className="bg-blue-100 rounded-lg text-blue-800 h-27 w-full p-5 text-center items-center font-bold">
          <p className="text-3xl mb-2">{totalQuestions}</p>
          <p>Questions</p>
        </div>
        <div className="bg-green-100 rounded-lg text-green-800 h-27 w-full p-5 text-center items-center font-bold">
          <p className="text-3xl mb-2">1:30</p>
          <p>Minutes</p>
        </div>
        <div className="bg-purple-100 rounded-lg text-purple-800 h-27 w-full p-5 text-center items-center font-bold">
          <p className="text-3xl mb-2">100%</p>
          <p>Max Score</p>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onStartQuiz}
          className="items-center mt-10 w-1/3 py-2.5 rounded-xl bg-linear-to-r from-[#709277] to-[#4C6A52] hover:bg-linear-to-r hover:from-[#46634c] hover:to-[#324d37] text-white font-medium text-xl"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default QuizStart;
