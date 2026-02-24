export default function ChatBubble({ msg }) {

  if (msg.role === "user") {
    return (
      <div className="bubble user">
        {msg.text}
      </div>
    );
  }

  return (
    <div className="bubble bot">

      {msg.evaluation && (
        <div className="evaluation">
          {msg.evaluation}
        </div>
      )}

      <div className="question">
        {msg.question}
      </div>

    </div>
  );
}
