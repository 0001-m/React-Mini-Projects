import React, { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [time, setTime] = useState(0); //time is our current state, setTime is the function used to update our state, 0 is setting initial state as zero
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else if (!running) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running]);
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="w-full max-w-md bg-slate-800 text-white rounded-2xl shadow-xl p-8 flex flex-col items-center space-y-6">
        <h1 className="text-3xl font-semibold tracking-wide">Stopwatch</h1>

        <div className="text-5xl font-mono tracking-widest">
          <span>{("0" + Math.floor((time / 60000) % 60)).slice(-2)}:</span>
          <span>{("0" + Math.floor((time / 1000) % 60)).slice(-2)}:</span>
          <span>{("0" + ((time / 10) % 100)).slice(-2)}</span>
        </div>

        <div className="flex gap-4">
          {running ? (
            <button
              onClick={() => setRunning(false)}
              className="px-6 py-2 rounded-lg bg-red-500 hover:bg-red-600 transition-colors duration-200 font-medium cursor-pointer"
            >
              Stop
            </button>
          ) : (
            <button
              onClick={() => setRunning(true)}
              className="px-6 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 transition-colors duration-200 font-medium cursor-pointer"
            >
              Start
            </button>
          )}

          <button
            onClick={() => setTime(0)}
            className="px-6 py-2 rounded-lg bg-slate-600 hover:bg-slate-500 transition-colors duration-200 font-medium cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
