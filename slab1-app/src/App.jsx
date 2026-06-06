import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Translator from "./components/Translator";
import StringGenerator from "./components/StringGenerator";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
      <div className="max-w-4xl mx-auto flex items-center justify-center">
        <div className="flex gap-1">
          <Link to="/" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition">
            Home
          </Link>
          <Link to="/translator" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition">
            Translator
          </Link>
          <Link to="/generator" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition">
            Generator
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 pt-32 pb-16 px-6">
      <div className="max-w-2xl mx-auto text-center">
        
        <span className="inline-block bg-indigo-100 text-indigo-600 text-xs font-semibold px-4 py-1 rounded-full mb-4 tracking-wide uppercase">
          QSkill Internship • June 2026
        </span>

        <h1 className="text-5xl font-bold text-gray-800 mb-4 leading-tight">
          Frontend Dev <br />
          <span className="text-indigo-600">Slab 1 Tasks</span>
        </h1>

        <p className="text-gray-500 text-lg mb-12">
          React + Tailwind CSS projects built during the QSkill internship program.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mb-12">
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-6 text-left hover:shadow-md transition">
            <div className="text-3xl mb-3">🌐</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-1">Text Translator</h2>
            <p className="text-gray-400 text-sm mb-4">Translate English text into any language using RapidAPI.</p>
            <Link to="/translator" className="inline-block bg-indigo-600 text-white text-sm px-5 py-2 rounded-lg hover:bg-indigo-700 transition">
              Open →
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-6 text-left hover:shadow-md transition">
            <div className="text-3xl mb-3">🔀</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-1">String Generator</h2>
            <p className="text-gray-400 text-sm mb-4">Generate random strings using useState, useCallback & useEffect.</p>
            <Link to="/generator" className="inline-block bg-blue-600 text-white text-sm px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Open →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-left">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            {["React", "Tailwind CSS", "React Router", "RapidAPI", "Vite", "useState", "useEffect", "useCallback"].map((tech) => (
              <span key={tech} className="bg-indigo-50 text-indigo-600 text-xs font-medium px-3 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/translator" element={<Translator />} />
        <Route path="/generator" element={<StringGenerator />} />
      </Routes>
    </BrowserRouter>
  );
}