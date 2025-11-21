import { useState, useEffect } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(false);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive) {
      interval = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) window.clearInterval(interval);
    };
  }, [isActive]);

  const toggleTimer = () => setIsActive((prev) => !prev);

  const resetTimer = () => {
    setIsActive(false);
    setSeconds(0);
  };

  const formatTime = (totalSeconds: number): string => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 w-64 flex flex-col items-center">
      <div className="text-6xl font-semibold text-gray-800 tracking-tight">
        {formatTime(seconds)}
      </div>

      <div className="mt-8 flex space-x-4">
        <button
          onClick={toggleTimer}
          className={`py-2 px-6 rounded-full text-white text-lg font-medium transition-all duration-300 ${isActive
            ? "!bg-red-500 hover:bg-red-600"
            : "!bg-blue-500 hover:bg-blue-600"
            }`}
        >
          {isActive ? "Pause" : "Start"}
        </button>

        <button
          onClick={resetTimer}
          className="py-2 px-6 rounded-full !bg-gray-500 hover:!bg-gray-600 text-white text-lg font-medium transition-all duration-300"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;
