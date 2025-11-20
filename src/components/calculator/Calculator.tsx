import { useState, useEffect } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  const handleKeyPress = (e: KeyboardEvent) => {
    e.preventDefault();
    const key = e.key;
    if (/[0-9]/.test(key)) {
      handleClick(key);
    } else if (["+", "-", "*", "/"].includes(key)) {
      handleClick(key);
    } else if (key === "Enter") {
      handleClick("=");
    } else if (key === "Backspace") {
      setInput((prev) => prev.slice(0, -1));
    } else if (key === ".") {
      handleClick(".");
    } else if (key.toLowerCase() === "c") {
      handleClick("C");
    }
  };

  // Keyboard support
  useEffect(() => {
    const listener = (e: KeyboardEvent) => handleKeyPress(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [input]);

  const handleClick = (value: string) => {
    switch (value) {
      case "C":
        setInput("");
        break;
      case "+/-":
        if (!input) return;
        try {
          const num = parseFloat(input);
          if (!isNaN(num)) setInput(String(-num));
        } catch {
          setInput("Error");
        }
        break;
      case "%":
        if (!input) return;
        try {
          const num = parseFloat(input);
          if (!isNaN(num)) setInput(String(num / 100));
        } catch {
          setInput("Error");
        }
        break;
      case "=":
        try {
          const result = eval(input);
          setInput(String(result));
        } catch {
          setInput("Error");
        }
        break;
      default:
        setInput(input + value);
        break;
    }
  };

  const buttons = [
    { label: "C", type: "function" },
    { label: "+/-", type: "function" },
    { label: "%", type: "function" },
    { label: "/", type: "operator" },
    { label: "7" }, { label: "8" }, { label: "9" }, { label: "*", type: "operator" },
    { label: "4" }, { label: "5" }, { label: "6" }, { label: "-", type: "operator" },
    { label: "1" }, { label: "2" }, { label: "3" }, { label: "+", type: "operator" },
    { label: "0", wide: true }, { label: "." }, { label: "=", type: "operator" }
  ];

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-64">
        <div className="mb-4 p-3 bg-gray-200 rounded text-right text-xl font-mono">
          {input || "0"}
        </div>
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn) => (
            <button
              key={btn.label}
              onClick={() => handleClick(btn.label)}
              className={
                `p-4 rounded-full text-xl font-semibold transition flex items-center justify-center ` +
                (btn.type === "operator"
                  ? "bg-orange-500 text-white hover:bg-orange-600"
                  : btn.type === "function"
                    ? "bg-gray-300 text-black hover:bg-gray-400"
                    : "bg-gray-600 text-white hover:bg-gray-700") +
                (btn.wide ? " col-span-2" : "")
              }
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Calculator;