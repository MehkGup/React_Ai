import { Send } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_GEMINI_KEY;
const API_URL = import.meta.env.VITE_GEMINI_URL;

console.log("KEY:", API_KEY);
console.log("URL:", API_URL);

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    { role: "ai", text: "Namaste! Main tumhara AI hoon 🤖" }
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!question.trim() || loading) return;

    const userMsg = question.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setQuestion("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${API_URL}?key=${API_KEY}`,
        { contents: [{ parts: [{ text: userMsg }] }] }
      );
      const reply = res.data.candidates[0].content.parts[0].text;
      setMessages(prev => [...prev, { role: "ai", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "ai", text: "⚠️ Error aaya, dobara try karo." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-dvh bg-slate-950 max-w-2xl mx-auto">

      {/* ── Header ── */}
      <div className="bg-slate-200 py-4 text-center text-2xl font-bold tracking-widest shrink-0">
        💬 Chat AI
      </div>

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {/* AI Avatar */}
            {msg.role === "ai" && (
              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-base shrink-0">
                🤖
              </div>
            )}

            {/* Bubble */}
            <div className={`max-w-[75%] px-4 py-2.5 text-sm md:text-base leading-relaxed whitespace-pre-wrap wrap-break-word
              ${msg.role === "user"
                ? "bg-amber-500 text-white rounded-t-2xl rounded-bl-2xl rounded-br-sm"
                : "bg-slate-700 text-slate-100 rounded-t-2xl rounded-br-2xl rounded-bl-sm"
              }`}
            >
              {msg.text}
            </div>

            {/* User Avatar */}
            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-base shrink-0">
                👤
              </div>
            )}
          </div>
        ))}

        {/* Loading dots */}
        {loading && (
          <div className="flex items-end gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
              🤖
            </div>
            <div className="bg-slate-700 px-5 py-4 rounded-2xl flex gap-1.5 items-center">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input Bar ── */}
      <div className="flex gap-2 p-3 bg-slate-800 border-t border-slate-700 shrink-0">
        <input
          className="flex-1 bg-slate-950 text-white placeholder-slate-500 rounded-full px-5 py-2.5 text-sm md:text-base outline-none focus:ring-2 focus:ring-amber-500 text-center"
          value={question}
          onChange={e => setQuestion(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Ask Anything...."
        />
        <button
          className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold px-5 py-2.5 rounded-full text-sm md:text-base transition-all shrink-0"
          onClick={sendMessage}
          disabled={loading || !question.trim()}
        >
          <Send/>
        </button>
      </div>

    </div>
  );
}


export default App
