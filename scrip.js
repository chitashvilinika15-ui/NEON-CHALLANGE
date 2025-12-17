const { useState, useEffect } = React;

function App() {
  const [count, setCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15); // 15 seconds
  const [gameOver, setGameOver] = useState(false);
  const [buttonPos, setButtonPos] = useState({ top: '50%', left: '50%' });

  useEffect(() => {
    if (timeLeft <= 0) {
      setGameOver(true);
      return;
    }
    if (!gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 0.01), 10);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, gameOver]);

  const handleClick = () => {
    // Small random penalty to make it tricky
    if (Math.random() < 0.05) {
      setCount(Math.max(0, count - Math.floor(Math.random() * 3))); // smaller penalty
    } else {
      setCount(count + 1);
    }

    // Move button randomly
    setButtonPos({
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`
    });

    // Win condition: 30 clicks
    if (count + 1 >= 30) {
      setGameOver(true);
    }
  };

  return (
    <div className="container">
      <h1 className="neon">⚡ Neon Click Challenge</h1>
      <p>Click the button 30 times in 15 seconds!</p>

      <p>Time left: {timeLeft.toFixed(2)} s</p>
      <p>Clicks: {count}</p>

      {!gameOver && (
        <button
          className="button"
          style={{ position: 'absolute', top: buttonPos.top, left: buttonPos.left, transform: 'translate(-50%, -50%)'}}
          onClick={handleClick}
        >
          Click Me
        </button>
      )}

      {gameOver && count >= 30 && <h2 className="neon">🎉 You won! Amazing!</h2>}
      {gameOver && count < 30 && <h2 className="neon">💀 Time's up! Try again.</h2>}
    </div>
  );
}

const root = ReactDOM.createRoot(
  document.getElementById("root")
);
root.render(<App />);
