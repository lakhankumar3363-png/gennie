import { useState } from 'react';
import './index.css';

export default function App() {
  const [gameState, setGameState] = useState('start');
  const [chatHistory, setChatHistory] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState("Think of an object or character, mortal! Are you ready?");
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  const startGame = () => {
    setGameState('playing');
    setChatHistory([]);
    handleAnswer("I am ready. Ask your first question!");
  };

  const handleAnswer = async (userAnswer) => {
    setLoading(true);
    const updatedHistory = [...chatHistory, { role: 'user', content: userAnswer }];
    setChatHistory(updatedHistory);

    try {
      const res = await fetch('http://localhost:8000/api/ask-genie', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: updatedHistory })
      });
      const data = await res.json();

      if (data.isPrediction) {
        setPrediction(data.predictionItem);
        setGameState('finished');
      } else {
        setCurrentQuestion(data.reply);
        setChatHistory([...updatedHistory, { role: 'assistant', content: data.reply }]);
      }
    } catch (error) {
      alert("Make sure your backend is running!");
    } finally {
      setLoading(false);
    }
  };

  const resetGame = () => {
    setGameState('start');
    setCurrentQuestion("Think of an object or character, mortal! Are you ready?");
    setPrediction("");
    setChatHistory([]);
  };

  return (
    <div className="app-container">
      <div className="genie-card">
        {gameState === 'start' && (
          <div className="screen">
            <h1>🔮 The Anime Genie</h1>
            <p>I can read your mind. Think of anything...</p>
            <button className="magic-btn" onClick={startGame}>Challenge the Genie</button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="screen">
            <div className="speech-bubble">
              <p>{loading ? "loading your question" : currentQuestion}</p>
            </div>
            <div className="button-grid">
              <button onClick={() => handleAnswer("lavde")} disabled={loading}>Yes</button>
              <button onClick={() => handleAnswer("No")} disabled={loading}>No</button>
              <button onClick={() => handleAnswer("I don't know")} disabled={loading}>Don't Know</button>
              <button onClick={() => handleAnswer("Probably")} disabled={loading}>Probably</button>
              <button onClick={() => handleAnswer("Probably not")} disabled={loading}>Probably Not</button>
            </div>
          </div>
        )}

        {gameState === 'finished' && (
          <div className="screen">
            <h2>Fufufu... I knew it!</h2>
            <h3>You are thinking of: <strong>{prediction}</strong></h3>
            <div className="image-container">
              <img 
                src={`https://image.pollinations.ai/prompt/${encodeURIComponent(prediction + " anime style")}`} 
                alt={prediction} 
                className="prediction-image"
              />
            </div>
            <button className="magic-btn" onClick={resetGame}>Play Again</button>
          </div>
        )}
      </div>
    </div>
  );
}