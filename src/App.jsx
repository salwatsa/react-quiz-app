import React from "react";
import Quiz from "./component/Quiz";
import Login from "./component/Login";
import logoQuizy from "./assets/message.svg";
import useLocalStorage from "./hooks/useLocalStorage";

const App = () => {
  // Cek login
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage("quizIsLoggedIn", false);
  const [username, setUsername] = useLocalStorage("quizUsername", "User");

  const handleLogin = (name) => {
    setUsername(name || "User");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("User");

    localStorage.removeItem("quizState");
    localStorage.removeItem("quizQuestions");
    localStorage.removeItem("quizCurrentIndex");
    localStorage.removeItem("quizScore");
    localStorage.removeItem("quizTimeLeft");
    localStorage.removeItem("quizSelectedAnswer");
    localStorage.removeItem("quizQuestionsAnswered");

    localStorage.removeItem("quizIsLoggedIn");
    localStorage.removeItem("quizUsername");
  };

  return (
    <div>
      {/* navbar */}
      <div className="w-full flex justify-between item-center p-4 sm:p-5 sm:px-24 absolute top-0 bg-white shadow-sm">
        <div className="flex">
          <img src={logoQuizy} alt="Quizy Logo" className="h-5 w-6 mt-1" />
          <h1 className="text-xl font-bold text-[#3D3D3D] ms-1">Quizy</h1>
        </div>

        {/* logout */}
        {isLoggedIn && (
          <div className="w-8 h-8 flex justify-center items-center rounded-full bg-green-800 text-white relative group">
            {username.charAt(0).toUpperCase()}
            <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-10">
              <ul className="list-none m-0 p-2 bg-gray-100 text-sm">
                <li
                  onClick={handleLogout}
                  className="py-1 px-2 hover:bg-gray-200 cursor-pointer pr-10"
                >
                  Logout
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* quiz */}
      {isLoggedIn ? <Quiz /> : <Login onLogin={handleLogin} />}
    </div>
  );
};

export default App;
