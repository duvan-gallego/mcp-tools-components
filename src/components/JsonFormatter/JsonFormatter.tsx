import React, { useState } from "react";

const JsonFormatter: React.FC = () => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const formatJson = () => {
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2); // pretty print
      setInput(formatted);
      setError("");
    } catch (err) {
      setError("Invalid JSON. Please check your syntax.");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-3 w-[850px]">
      <h1 className="text-xl font-semibold">JSON Formatter</h1>

      <textarea
        className="w-full h-[500px] p-3 border rounded-md font-mono text-sm 
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Paste your JSON here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {error && (
        <div className="text-red-600 text-sm font-medium">{error}</div>
      )}

      <div className="flex gap-2 justify-end">
        <button
          onClick={formatJson}
          className="px-4 py-2 !bg-blue-600 text-white rounded-md 
                     hover:!bg-blue-700 transition"
        >
          Format JSON
        </button>

        <button
          onClick={copyToClipboard}
          className="px-4 py-2 !bg-green-600 text-white rounded-md 
                     hover:!bg-green-700 transition"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
};

export default JsonFormatter;
