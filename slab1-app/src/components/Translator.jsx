import { useState } from "react";

const LANGUAGES = [
  { code: "hi", name: "Hindi" },
  { code: "mr", name: "Marathi" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
];

export default function Translator() {
  const [input, setInput] = useState("");
  const [target, setTarget] = useState("hi");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

 const translate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(input)}&langpair=en|${target}`
      );
      const data = await res.json();
      setOutput(data.responseData.translatedText);
    } catch {
      setOutput("Error: Translation failed.");
    }
    setLoading(false);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6 pt-24">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-indigo-700 mb-2">Text Translator</h1>
        <p className="text-gray-400 text-sm mb-6">English → Your Language</p>

        <label className="block text-sm font-medium text-gray-600 mb-1">Enter text</label>
        <textarea
          className="w-full border-2 border-indigo-100 focus:border-indigo-400 outline-none rounded-xl p-3 mb-4 text-sm resize-none transition"
          rows={4}
          placeholder="Type something in English..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <label className="block text-sm font-medium text-gray-600 mb-1">Select language</label>
        <select
          className="w-full border-2 border-indigo-100 focus:border-indigo-400 outline-none rounded-xl p-2 mb-6 text-sm transition"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        >
          {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
        </select>

        <button
          onClick={translate}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? "Translating..." : "Translate →"}
        </button>

        {output && (
          <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-xl p-4 text-sm text-indigo-800">
            {output}
          </div>
        )}
      </div>
    </div>
  );
}