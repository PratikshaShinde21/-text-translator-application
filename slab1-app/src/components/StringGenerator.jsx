import { useState, useCallback, useEffect } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export default function StringGenerator() {
  const [length, setLength] = useState(12);
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

  const generate = useCallback(() => {
    let str = "";
    for (let i = 0; i < length; i++) {
      str += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
    }
    setResult(str);
    setHistory((prev) => [str, ...prev.slice(0, 4)]);
  }, [length]);

  useEffect(() => { generate(); }, [generate]);

 return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6 pt-24">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-blue-700 mb-2">String Generator</h1>
        <p className="text-gray-400 text-sm mb-6">Random alphanumeric string</p>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <label>Length</label>
            <span className="font-semibold text-blue-600">{length}</span>
          </div>
          <input
            type="range" min="4" max="32" value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="bg-blue-50 border-2 border-blue-100 rounded-xl p-4 font-mono text-lg break-all text-blue-800 mb-6 text-center">
          {result}
        </div>

        <button
          onClick={generate}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
        >
          Generate →
        </button>

        {history.length > 1 && (
          <div className="mt-6">
            <p className="text-sm text-gray-400 mb-3">Recent</p>
            <div className="space-y-2">
              {history.slice(1).map((s, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-2 font-mono text-sm text-gray-500">{s}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}