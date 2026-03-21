import { ArrowLeft, Send } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

export default function TestAgent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      type: "bot",
      text: `Hello! I'm ${id}. How can I assist you today?`,
    },
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;

    setChat([
      ...chat,
      { type: "user", text: message },
      { type: "bot", text: "This is a demo response." },
    ]);

    setMessage("");
  };

  return (
    <div className="bg-[#020617] text-white min-h-screen flex flex-col">

      {/* HEADER */}
      <div className="max-w-5xl w-full mx-auto px-4 md:px-6 py-6">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* TITLE CARD */}
        <div className="border border-slate-800 rounded-xl p-4 flex items-center gap-4 bg-[#0b1220]">
          <div className="bg-indigo-600/30 w-10 h-10 flex items-center justify-center rounded-lg">
            {id.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="font-medium capitalize">
              Testing: {id}
            </p>
            <p className="text-sm text-gray-400">
              Sandboxed environment • No charges
            </p>
          </div>
        </div>

      </div>

      {/* CHAT AREA */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-4 md:px-6">

        <div className="space-y-4">

          {chat.map((msg, i) => (
            <div
              key={i}
              className={`max-w-md px-4 py-3 rounded-xl text-sm ${
                msg.type === "bot"
                  ? "bg-[#0b1220] text-white"
                  : "bg-indigo-600 text-white ml-auto"
              }`}
            >
              {msg.text}
            </div>
          ))}

        </div>

      </div>

      {/* INPUT AREA */}
      <div className="max-w-5xl w-full mx-auto px-4 md:px-6 py-6">

        <div className="flex gap-3">

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-[#020617] border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
          />

          <button
            onClick={sendMessage}
            className="bg-indigo-600 hover:bg-indigo-500 px-4 rounded-xl flex items-center justify-center"
          >
            <Send size={18} />
          </button>

        </div>

        {/* FINISH BUTTON */}
        <button
          onClick={() => navigate("/marketplace")}
          className="w-full mt-4 border border-slate-800 py-3 rounded-xl hover:bg-slate-800"
        >
          Finish Testing
        </button>

      </div>

    </div>
  );
}