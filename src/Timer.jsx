import { useState, useEffect } from 'react';

function Timer() {
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((old) => {
        if (old <= 1) {
          setIsRunning(false);
          return 0;
        }
        return old - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const startTimer = () => {
    const soniya = Number(input);
    
    if (isNaN(soniya) || soniya <= 0) {
      alert("Iltimos, musbat son kiriting!");
      return;
    }

    setTimeLeft(soniya);
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  return (
    <div className="p-8 bg-gray-200 min-h-screen max-w-175 m-auto">
      <h2 className="text-2xl text-purple-800 mb-6">Timer</h2>

      <div className="mb-6 flex flex-wrap gap-3">
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Masalan: 70"
          disabled={isRunning}
          className="p-2 text-lg border-2 border-black rounded-none focus:outline-none w-45"
        />

        <button
          onClick={startTimer}
          disabled={isRunning || !input}
          className="px-4 py-2 bg-orange-500 border-2 border-black text-black font-bold hover:bg-orange-600 disabled:bg-gray-400"
        >
          Boshlash
        </button>

        {isRunning && (
          <button
            onClick={stopTimer}
            className="px-4 py-2 bg-red-600 text-white border-2 border-black font-bold hover:bg-red-700"
          >
            To'xtatish
          </button>
        )}
      </div>

      <div 
        className={`text-6xl font-bold font-mono p-6 inline-block border-4 border-black ${
          timeLeft <= 10 ? ' text-red-800' : 'bg-green-200 text-green-800'
        }`}
      >
        {timeLeft}
      </div>

      {timeLeft === 0 && !isRunning && input && (
        <div className="mt-6 text-4xl text-red-900 font-bold">
          Tugadi!
        </div>
      )}

      {isRunning && timeLeft > 0 && (
        <p className="mt-4 text-blue-700 text-lg">
          Hisoblanmoqda...
        </p>
      )}
    </div>
  );
}

export default Timer;