import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [birdPosition, setBirdPosition] = useState(250);
  const [gameStarted, setGameStarted] = useState(false);
  const [pipeHeight, setPipeHeight] = useState(200);
  const [pipeLeft, setPipeLeft] = useState(500);
  const [score, setScore] = useState(0);

  const gravity = 6;
  const jumpHeight = 70;
  const gameHeight = 500;
  const gameWidth = 500;
  const pipeWidth = 60;
  const gap = 150;

  // Bird falling
  useEffect(() => {
    if (gameStarted && birdPosition < gameHeight - 40) {
      const timer = setInterval(() => {
        setBirdPosition((pos) => pos + gravity);
      }, 30);
      return () => clearInterval(timer);
    }
  }, [birdPosition, gameStarted]);

  // Pipes moving
  useEffect(() => {
    if (gameStarted && pipeLeft >= -pipeWidth) {
      const pipeInterval = setInterval(() => {
        setPipeLeft((left) => left - 5);
      }, 30);
      return () => clearInterval(pipeInterval);
    } else if (gameStarted) {
      setPipeLeft(gameWidth);
      setPipeHeight(Math.floor(Math.random() * (gameHeight - gap)));
      setScore((s) => s + 1);
    }
  }, [gameStarted, pipeLeft]);

  // Collision detection
  useEffect(() => {
    const hitPipe = birdPosition < pipeHeight || birdPosition > pipeHeight + gap;

    if (pipeLeft >= 0 && pipeLeft <= pipeWidth && hitPipe) {
      setGameStarted(false);
      alert(`Game Over! Your Score: ${score}`);
      resetGame();
    }
  }, [birdPosition, pipeHeight, pipeLeft, score]);

  const handleJump = () => {
    if (gameStarted) {
      const newBirdPos = birdPosition - jumpHeight;
      setBirdPosition(newBirdPos < 0 ? 0 : newBirdPos);
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setBirdPosition(250);
    setPipeLeft(gameWidth);
    setScore(0);
  };

  const resetGame = () => {
    setGameStarted(false);
    setBirdPosition(250);
    setPipeLeft(gameWidth);
    setScore(0);
  };

  // 🖱️ Mouse click or ⌨️ Spacebar for jump
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        e.preventDefault(); // stop page scroll
        handleJump();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div className="game-container" onClick={handleJump}>
      <div className="score">Score: {score}</div>

      {!gameStarted && (
        <button className="start-btn" onClick={startGame}>
          Start Game
        </button>
      )}

      {/* Yellow Dot Bird */}
      <div className="bird" style={{ top: birdPosition }} />

      {/* Top Pipe */}
      <div
        className="pipe top-pipe"
        style={{
          left: pipeLeft,
          height: pipeHeight,
        }}
      />

      {/* Bottom Pipe */}
      <div
        className="pipe bottom-pipe"
        style={{
          left: pipeLeft,
          height: gameHeight - pipeHeight - gap,
        }}
      />
    </div>
  );
}

export default App;
