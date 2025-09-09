import React, { useState } from "react";

const App = () => {
  const [age, SetAge] = useState(0);
  const [birthdate, Setbirthdate] = useState("");

  const CalculateAge = () => {
    const today = new Date();
    const BirthdateDate = new Date(birthdate);

    let age = today.getFullYear() - BirthdateDate.getFullYear();
    const monthDiff = today.getMonth() - BirthdateDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < BirthdateDate.getDate())
    ) {
      age--;
    }
    SetAge(age);
  };

  const resetFun = () => {
    Setbirthdate("");
    SetAge(0);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-4xl border-2 rounded-lg shadow-xl shadow-blue-500 bg-white p-6">
        <h1 className="text-center text-2xl font-bold mb-6">Age Calculator</h1>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Input Section */}
          <div className="flex flex-col gap-6 w-full md:w-1/2">
            <input
              className="border-2 border-red-500 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              type="date"
              value={birthdate}
              onChange={(e) => Setbirthdate(e.target.value)}
            />

            <button
              onClick={CalculateAge}
              className="border-2 border-black rounded-md bg-red-400 py-2 hover:bg-red-500 transition"
            >
              Calculate Age
            </button>
            <button
              onClick={resetFun}
              className="border-2 border-black rounded-md bg-green-500 py-2 hover:bg-green-600 transition"
            >
              Reset
            </button>
          </div>

          {/* Result Section */}
          <div className="flex flex-col items-center justify-center border-2 border-red-300 rounded-lg w-full md:w-1/2 py-8">
            <h1 className="text-lg font-semibold">Your Age</h1>
            <h2 className="text-3xl font-bold mt-2 text-blue-600">
              {age > 0 ? `${age}` : ""}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
