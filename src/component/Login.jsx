import React, { useState } from "react";

const Login = ({ onLogin }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim()) {
      onLogin(name);
    } else {
      alert("Name cannot be empty!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen  bg-linear-to-br from-[#7A9E80] to-[#4C6A52]">
      {/* bg-linear-to-br from-[#7A9E80] to-[#4C6A52] */}
      <div className="bg-white p-10 rounded-lg shadow-lg  w-full sm:w-96 text-slate-800">
        <h2 className="text-4xl font-semibold text-center">Login</h2>
        <p className="text-xl mt-3 text-center text-slate-500 mx-3">
          Welcome back. Login to continue your learning journey.
        </p>

        <form className="mt-10" onSubmit={handleSubmit}>
          <div className="mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-gray-200">
            {/* <img src={assets.mail_icon} alt="" /> */}
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              className="bg-transparent outline-none text-slate-900"
              type="text"
              placeholder="Username"
              required
            />
          </div>
          {/* <div className="mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-gray-200">
            <input
              // onChange={(e) => setPassword(e.target.value)}
              // value={password}
              className="bg-transparent outline-none text-slate-900"
              type="password"
              placeholder="Password"
              required
            />
          </div> */}
          <button
            type="submit"
            className="w-full mt-1 py-2.5 rounded-full bg-linear-to-r from-[#4C6A52] to-[#425C47] 
         hover:from-[#54745a] hover:to-[#4C6A52] transition-all text-white font-medium"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
