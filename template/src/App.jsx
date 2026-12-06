import { useState } from "react";
import "./App.css";

function App() {

  // Messages Store చేయడానికి
  const [messages, setMessages] = useState([]);

  // User టైప్ చేసే ప్రశ్న
  const [message, setMessage] = useState("");

  // AI Answer వచ్చే వరకు Loading
  const [loading, setLoading] = useState(false);

  // Send Button Click చేసినప్పుడు
  const sendMessage = async (e) => {

    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    // పాత Conversation ను History గా తీసుకోవడం
    const history = messages.map((item) => ({
      role: item.role,
      text: item.text
    }));

    // User Message ను Screen పై చూపించడం
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {

      // Backend API కి Request పంపడం
      const response = await fetch(
        "https://ai-study-assistant-qr8g.onrender.com/api/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            message: userMessage,
            history: history
          })
        }
      );

      if (!response.ok) {
        throw new Error("AI request failed");
      }

      const data = await response.json();

      // AI Answer ను Screen పై చూపించడం
      setMessages((prev) => [
        ...prev,
        { role: "model", text: data.answer }
      ]);

    } catch (error) {

      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Sorry! Backend connection failed. Check your server."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      <header>
        <h1>AI Study Assistant</h1>
        <p>Your Personal AI Learning Partner</p>
      </header>

      <main className="chat-box">

        {messages.length === 0 && (
          <div className="welcome">
            <h2>Hello! 👋</h2>
            <p>Ask me anything about your studies.</p>
          </div>
        )}

        {messages.map((item, index) => (
          <div
            key={index}
            className={`message ${item.role}`}
          >
            <strong>
              {item.role === "user" ? "You" : "AI"}
            </strong>

            <p>{item.text}</p>
          </div>
        ))}

        {loading && (
          <p className="loading">AI is thinking...</p>
        )}

      </main>

      <form onSubmit={sendMessage} className="input-area">

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask your question..."
        />

        <button type="submit" disabled={loading}>
          Send
        </button>

      </form>

    </div>
  );
}

export default App;