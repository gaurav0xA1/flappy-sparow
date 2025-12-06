import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import sparrowImage from './sparrow.png';
import sparrowSound from './sparrow.mp3';
import bhagBgm from './bhag-bgm.mp3';
import introSound from './intro.mp3';
import introBgm from './intro-bgm.mp3';

// Responsive sizing based on screen width
const getResponsiveValues = () => {
  const screenWidth = window.innerWidth;
  const isSmartwatch = screenWidth < 300;
  const isMobile = screenWidth < 768;
  
  return {
    BIRD_SIZE: isSmartwatch ? 25 : isMobile ? 35 : 50,
    GRAVITY: isSmartwatch ? 0.4 : isMobile ? 0.5 : 0.6,
    JUMP_HEIGHT: isSmartwatch ? -6 : isMobile ? -8 : -10,
    PIPE_WIDTH: isSmartwatch ? 40 : isMobile ? 60 : 80,
    PIPE_GAP: isSmartwatch ? 120 : isMobile ? 180 : 250,
    PIPE_SPEED: isSmartwatch ? 1.5 : isMobile ? 2 : 3,
    PIPE_SPACING: isSmartwatch ? 100 : isMobile ? 180 : 320,
  };
};

function App() {
  const responsive = getResponsiveValues();
  const BIRD_SIZE = responsive.BIRD_SIZE;
  const GRAVITY = responsive.GRAVITY;
  const JUMP_HEIGHT = responsive.JUMP_HEIGHT;
  const PIPE_WIDTH = responsive.PIPE_WIDTH;
  const PIPE_GAP = responsive.PIPE_GAP;
  const PIPE_SPEED = responsive.PIPE_SPEED;
  const PIPE_SPACING = responsive.PIPE_SPACING;
  
  const [gameWidth] = useState(window.innerWidth);
  const [gameHeight] = useState(window.innerHeight);
  const [showIntro, setShowIntro] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [birdPosition, setBirdPosition] = useState(window.innerHeight / 2);
  const [birdVelocity, setBirdVelocity] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [pipes, setPipes] = useState([]);
  const gameLoop = useRef(null);
  const audioRef = useRef(new Audio(sparrowSound));
  const bgmRef = useRef(null);
  const introRef = useRef(null);
  const introBgmRef = useRef(null);
  const lastFrameTime = useRef(Date.now());
  const frameSkip = useRef(0);

  // Setup audio files
  useEffect(() => {
    const bgm = new Audio(bhagBgm);
    bgm.loop = true;
    bgm.volume = 0.5;
    bgmRef.current = bgm;

    const intro = new Audio(introSound);
    intro.loop = true;
    intro.volume = 0.7;
    introRef.current = intro;

    const introBg = new Audio(introBgm);
    introBg.loop = true;
    introBg.volume = 0.5;
    introBgmRef.current = introBg;

    // Start with muted state
    intro.muted = isMuted;
    introBg.muted = isMuted;

    // Start playing intro audios immediately (muted by default)
    intro.play().catch(err => console.log('Intro play error:', err));
    introBg.play().catch(err => console.log('Intro BGM play error:', err));

    return () => {
      bgm.pause();
      intro.pause();
      introBg.pause();
    };
  }, [isMuted]);

  // Handle mute/unmute toggle
  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (introRef.current) {
      introRef.current.muted = !isMuted;
    }
    if (introBgmRef.current) {
      introBgmRef.current.muted = !isMuted;
    }
  };

  // Stop intro music when game starts
  useEffect(() => {
    if (!showIntro) {
      if (introRef.current) {
        introRef.current.pause();
        introRef.current.currentTime = 0;
      }
      if (introBgmRef.current) {
        introBgmRef.current.pause();
        introBgmRef.current.currentTime = 0;
      }
    }
  }, [showIntro]);

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const gameLoopFunction = () => {
        const now = Date.now();
        const deltaTime = now - lastFrameTime.current;
        
        // Target 30 FPS on mobile for better performance
        if (deltaTime < 33) {
          gameLoop.current = requestAnimationFrame(gameLoopFunction);
          return;
        }
        
        lastFrameTime.current = now;
        
        // Batch all state updates together
        setBirdPosition((pos) => {
          const newPos = pos + birdVelocity;
          if (newPos < 0 || newPos > gameHeight - BIRD_SIZE) {
            setGameOver(true);
            return pos;
          }
          return newPos;
        });

        setBirdVelocity((vel) => vel + GRAVITY);

        setPipes((currentPipes) => {
          let needsUpdate = false;
          const updatedPipes = [];
          
          // Efficient single-pass update
          for (let i = 0; i < currentPipes.length; i++) {
            const pipe = currentPipes[i];
            const newX = pipe.x - PIPE_SPEED;
            
            // Keep pipes that are still visible
            if (newX > -PIPE_WIDTH - 50) {
              updatedPipes.push({
                x: newX,
                topHeight: pipe.topHeight,
                passed: pipe.passed
              });
            } else {
              needsUpdate = true;
            }
          }

          // Add new pipe if needed
          const lastPipe = updatedPipes[updatedPipes.length - 1];
          if (!lastPipe || lastPipe.x < gameWidth - PIPE_SPACING) {
            const minTopHeight = 100;
            const maxTopHeight = gameHeight - PIPE_GAP - 200;
            const topHeight = Math.random() * (maxTopHeight - minTopHeight) + minTopHeight;
            
            updatedPipes.push({
              x: gameWidth + 50,
              topHeight: topHeight,
              passed: false,
            });
            needsUpdate = true;
          }

          return needsUpdate || updatedPipes.length !== currentPipes.length ? updatedPipes : currentPipes;
        });
        
        gameLoop.current = requestAnimationFrame(gameLoopFunction);
      };

      gameLoop.current = requestAnimationFrame(gameLoopFunction);

      return () => {
        if (gameLoop.current) {
          cancelAnimationFrame(gameLoop.current);
        }
      };
    }
  }, [gameStarted, gameOver, birdVelocity, gameWidth, gameHeight]);

  useEffect(() => {
    if (!gameStarted || gameOver || pipes.length === 0) return;

    const birdLeft = 50;
    const birdRight = 50 + BIRD_SIZE;
    const birdTop = birdPosition;
    const birdBottom = birdPosition + BIRD_SIZE;

    // Only check collision with pipes near the bird (optimization)
    let hasCollision = false;
    let scoreUpdated = false;

    for (let i = 0; i < pipes.length; i++) {
      const pipe = pipes[i];
      
      // Skip pipes that are too far away
      if (pipe.x > birdRight + 100 || pipe.x + PIPE_WIDTH < birdLeft - 100) {
        continue;
      }

      const pipeLeft = pipe.x;
      const pipeRight = pipe.x + PIPE_WIDTH;
      const gapTop = pipe.topHeight;
      const gapBottom = pipe.topHeight + PIPE_GAP;

      // Check horizontal overlap
      const horizontalOverlap = birdRight > pipeLeft + 10 && birdLeft < pipeRight - 10;

      if (horizontalOverlap) {
        // Check if bird is outside the gap (hitting top or bottom pipe)
        if (birdTop < gapTop - 5 || birdBottom > gapBottom + 5) {
          hasCollision = true;
          break;
        }
      }

      // Update score
      if (!pipe.passed && pipe.x + PIPE_WIDTH < 50) {
        pipe.passed = true;
        scoreUpdated = true;
      }
    }

    if (hasCollision) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      if (bgmRef.current) {
        bgmRef.current.pause();
      }
      setGameOver(true);
    }

    if (scoreUpdated) {
      setScore((s) => s + 1);
    }
  }, [pipes, birdPosition, gameStarted, gameOver]);

  const handlePlayGame = () => {
    setShowIntro(false);
  };

  const handleJump = () => {
    if (!gameStarted) {
      setGameStarted(true);
      setBirdVelocity(JUMP_HEIGHT);
      if (bgmRef.current) {
        bgmRef.current.play().catch(() => {});
      }
    } else if (!gameOver) {
      setBirdVelocity(JUMP_HEIGHT);
    }
  };

  const handleRestart = () => {
    setBirdPosition(gameHeight / 2);
    setBirdVelocity(0);
    setGameStarted(false);
    setGameOver(false);
    setScore(0);
    setPipes([]);
    if (bgmRef.current) {
      bgmRef.current.currentTime = 0;
      bgmRef.current.play().catch(() => {});
    }
  };

  const handleKeyPress = (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      handleJump();
    }
  };

  const handleTouchStart = (e) => {
    e.preventDefault();
    handleJump();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameStarted, gameOver]);

  return (
    <div className="App">
      {showIntro ? (
        <div className="intro-screen">
          <button className="mute-button" onClick={toggleMute}>
            {isMuted ? '🔇' : '🔊'}
          </button>
          <div className="intro-content">
            <h1 className="intro-title">Flappy Sparrow</h1>
            <img src={sparrowImage} alt="Sparrow" className="intro-sparrow" />
            <p className="intro-text">Get ready to fly!</p>
            <button className="play-button" onClick={handlePlayGame}>
              PLAY
            </button>
          </div>
        </div>
      ) : (
        <div className="game-container" onClick={handleJump} onTouchStart={handleTouchStart}>
          <div className="game-area" style={{ width: gameWidth, height: gameHeight }}>
          {/* Bird */}
          <img
            src={sparrowImage}
            alt="Bird"
            className="bird"
            style={{
              top: birdPosition,
              left: 50,
              width: BIRD_SIZE,
              height: BIRD_SIZE,
            }}
          />

          {/* Pipes */}
          {pipes.map((pipe, index) => (
            <React.Fragment key={index}>
              <div
                className="pipe pipe-top"
                style={{
                  left: pipe.x,
                  height: pipe.topHeight,
                  width: PIPE_WIDTH,
                }}
              />
              <div
                className="pipe pipe-bottom"
                style={{
                  left: pipe.x,
                  top: pipe.topHeight + PIPE_GAP,
                  height: gameHeight - pipe.topHeight - PIPE_GAP,
                  width: PIPE_WIDTH,
                }}
              />
            </React.Fragment>
          ))}

          {/* Score */}
          <div className="score">{score}</div>

          {/* Start Screen */}
          {!gameStarted && !gameOver && (
            <div className="overlay">
              <h1>Flappy Bird</h1>
              <p>Click or Press Space to Start</p>
            </div>
          )}

          {/* Game Over Screen */}
          {gameOver && (
            <div className="overlay">
              <h1>Game Over!</h1>
              <p>Score: {score}</p>
              <button onClick={handleRestart}>Play Again</button>
            </div>
          )}
        </div>
        </div>
      )}
    </div>
  );
}

export default App;
