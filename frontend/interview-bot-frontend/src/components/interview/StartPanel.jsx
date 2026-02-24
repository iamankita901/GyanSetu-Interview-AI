import { useState } from "react";

export default function StartPanel({ onStart }) {

  const [level, setLevel] = useState("easy");
  const [topic, setTopic] = useState("dsa");

  return (
    <div className="start-panel">
      <h2 className="panel-title">Build Interview Confidence</h2>
      <p className="panel-subtitle">
        Pick your challenge settings and start a focused mock session.
      </p>

      <div className="panel-field">
        <label htmlFor="level">Difficulty</label>
        <select id="level" value={level} onChange={e => setLevel(e.target.value)}>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div className="panel-field">
        <label htmlFor="topic">Interview Track</label>
        <select id="topic" value={topic} onChange={e => setTopic(e.target.value)}>
          <option value="dsa">DSA</option>
          <option value="oops">OOPS / Java</option>
          <option value="hr">HR</option>
          <option value="english">English Communication</option>
        </select>
      </div>

      <button className="start-btn" onClick={onStart}>
        Start Interview
      </button>

    </div>
  );
}

