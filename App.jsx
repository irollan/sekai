import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [time, setTime] = useState(new Date());
  const [mood, setMood] = useState("melancholy");
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState("");

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const addNote = () => {
    if (note.trim() !== "") {
      setNotes([...notes, note]);
      setNote("");
    }
  };

  const moods = ["melancholy", "hopeful", "dreamy", "lonely", "serene"];

  const moodColors = {
    melancholy: "from-[#1e1b4b] via-[#312e81] to-[#1e3a8a]",
    hopeful: "from-[#22d3ee] via-[#38bdf8] to-[#0ea5e9]",
    dreamy: "from-[#6366f1] via-[#8b5cf6] to-[#a855f7]",
    lonely: "from-[#111827] via-[#1e293b] to-[#334155]",
    serene: "from-[#a5f3fc] via-[#67e8f9] to-[#38bdf8]",
  };

  return (
    <div
      className={`relative min-h-screen w-full bg-gradient-to-br ${moodColors[mood]} 
      transition-all duration-1000 flex flex-col items-center justify-center overflow-hidden`}
    >
      {/* 🌌 Animated gradient layer */}
      <div className="absolute inset-0 bg-[linear-gradient(-45deg,#1e1b4b,#312e81,#1e3a8a,#0ea5e9,#6366f1)] bg-[length:400%_400%] animate-bgFlow opacity-40"></div>

      {/* ✨ Floating particle orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      {/* 🕰️ Clock */}
      <div className="absolute top-6 right-8 text-white/80 text-lg font-light tracking-wider animate-fadeIn">
        {time.toLocaleTimeString()}
      </div>

      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-light text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] mb-4 animate-fadeInSlow">
        Project SEKAI: 25:00
      </h1>
      <p className="text-white/70 italic text-lg mb-10 animate-fadeIn delay-500">
        “When the city sleeps, our voices echo in the dream.”
      </p>

      {/* Greeting Card */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center shadow-[0_0_25px_rgba(255,255,255,0.15)] w-[90%] max-w-md animate-rise">
        <input
          type="text"
          placeholder="Type your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-white/40 focus:outline-none"
        />
        <p className="mt-3 text-white/90 text-xl transition-opacity duration-500">
          {name
            ? `Hey, ${name} — welcome back to the world between dreams.`
            : "Who are you in this sleepless city?"}
        </p>
      </div>

      {/* Mood Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mt-8 animate-fadeIn delay-700">
        {moods.map((m) => (
          <button
            key={m}
            onClick={() => setMood(m)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition backdrop-blur-md shadow-md ${
              mood === m
                ? "bg-white/80 text-gray-900"
                : "bg-white/20 text-white hover:bg-white/40"
            }`}
          >
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      {/* Notes / ChatSection */}
      <div className="mt-10 bg-white/10 backdrop-blur-md rounded-2xl p-6 w-[90%] max-w-md text-white animate-rise delay-1000">
        <h2 className="text-xl font-semibold mb-3 text-white/90">
          💬 Thoughts from 25:00
        </h2>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Leave a note..."
            className="flex-1 p-2 rounded bg-white/20 text-white placeholder-white/40 focus:outline-none"
          />
          <button
            onClick={addNote}
            className="px-3 py-2 bg-white/30 hover:bg-white/50 rounded-lg transition text-gray-900 font-semibold"
          >
            Add
          </button>
        </div>
        <ul className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20">
          {notes.map((n, i) => (
            <li
              key={i}
              className="bg-white/10 rounded-lg px-3 py-2 text-white/90 italic border border-white/20 animate-fadeIn"
            >
              {n}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
