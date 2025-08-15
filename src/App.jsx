import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [ques, setQues] = useState("");
  const [answer, setAnswer] = useState("");

  async function generateAnswer() {
    setAnswer("Generating answer...");

    try {
      const response = await axios({
        url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyDx9MYruq9Qn7e_kLN2m2H9JGv_Sk6yUrw",
        method: "POST",
        data: {
          contents: [
            {
              role: "user",
              parts: [{ text: ques }],
            },
          ],
        },
      });

      setAnswer(
        response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
          "No response"
      );
    } catch (err) {
      console.error(err);
      setAnswer("Error generating answer.");
    }
  }

  return (
    <div className="app-container">
      <h1 className="title">Chat with AI</h1>

      <textarea
        className="question-box"
        value={ques}
        cols={35}
        rows={10}
        onChange={(e) => setQues(e.target.value)}
        placeholder="Type your question here..."
      ></textarea>

      <button className="generate-btn" onClick={generateAnswer}>
        Generate Answer
      </button>

      <pre className="answer-box">{answer}</pre>
    </div>
  );
}

export default App;
