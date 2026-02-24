import { useEffect, useState } from "react";
import ChatBubble from "./ChatBubble";
import TeacherAvatar from "./TeacherAvatar";

export default function ChatPanel() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sessionId] = useState(crypto.randomUUID());

  useEffect(() => {
    let ignore = false;

    async function startInterview() {
      const res = await fetch("http://127.0.0.1:8000/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          message: ""
        })
      });

      const data = await res.json();

      if (!ignore) {
        setMessages([
          {
            role: "bot",
            evaluation: "",
            question: data.answer
          }
        ]);
      }
    }

    startInterview();

    return () => {
      ignore = true;
    };
  }, [sessionId]);

  async function sendMessage() {

    if (!input.trim()) return;

    const userText = input;
    setInput("");

    setMessages(m => [
      ...m,
      { role: "user", text: userText }
    ]);

    const res = await fetch("http://127.0.0.1:8000/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_id: sessionId,
        message: userText
      })
    });

    const data = await res.json();

    // backend already sends:
    // Evaluation: ...
    // Question: ...

    const lines = data.answer.split("\n");

    const evaluation = lines.find(l => l.startsWith("Evaluation:")) || "";
    const question = lines.find(l => l.startsWith("Question:")) || data.answer;

    setMessages(m => [
      ...m,
      {
        role: "bot",
        evaluation: evaluation.replace("Evaluation:", "").trim(),
        question: question.replace("Question:", "").trim()
      }
    ]);
  }

  return (
    <div className="chat-panel">

      <TeacherAvatar />

      <div className="chat-box">
        {messages.map((m, i) => (
          <ChatBubble key={i} msg={m} />
        ))}
      </div>

      <div className="input-row">
        <input
          className="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your answer..."
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button className="send-btn" onClick={sendMessage}>Send</button>
      </div>

    </div>
  );
}
