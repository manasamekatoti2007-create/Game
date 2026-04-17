import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, Zap } from 'lucide-react';
import { GameStatus, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

interface SnakeGameProps {
  score: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
  highScore: number;
  setHighScore: React.Dispatch<React.SetStateAction<number>>;
}

export default function SnakeGame({ score, setScore, highScore, setHighScore }: SnakeGameProps) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setFood(generateFood(INITIAL_SNAKE));
    setStatus(GameStatus.PLAYING);
  };

  const gameOver = () => {
    setStatus(GameStatus.GAME_OVER);
    if (score > highScore) setHighScore(score);
  };

  const moveSnake = useCallback(() => {
    const head = snake[0];
    const newHead = {
      x: head.x + direction.x,
      y: head.y + direction.y,
    };

    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y < 0 ||
      newHead.y >= GRID_SIZE ||
      snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
    ) {
      gameOver();
      return;
    }

    const newSnake = [newHead, ...snake];

    if (newHead.x === food.x && newHead.y === food.y) {
      setScore((s) => s + 10);
      setFood(generateFood(newSnake));
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food, generateFood, score]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (status !== GameStatus.PLAYING) return;
      switch (e.key) {
        case 'ArrowUp': case 'w': if (direction.y !== 1) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': case 's': if (direction.y !== -1) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': case 'a': if (direction.x !== 1) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': case 'd': if (direction.x !== -1) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, status]);

  const gameLoop = useCallback((timestamp: number) => {
    if (status !== GameStatus.PLAYING) return;
    if (timestamp - lastUpdateRef.current > Math.max(80, BASE_SPEED - score / 5)) {
      moveSnake();
      lastUpdateRef.current = timestamp;
    }
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [status, moveSnake, score]);

  useEffect(() => {
    if (status === GameStatus.PLAYING) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else if (gameLoopRef.current) {
      cancelAnimationFrame(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [status, gameLoop]);

  return (
    <div className="relative w-[440px] h-[440px] bg-black border-2 border-border shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden">
      <div 
        className="grid w-full h-full"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const segmentIndex = snake.findIndex((s) => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div key={i} className="relative border-[0.5px] border-white/[0.02]">
              {segmentIndex !== -1 && (
                <motion.div 
                  layoutId={segmentIndex === 0 ? 'head' : `body-${i}`}
                  className={`absolute inset-0 rounded-[2px] ${
                    segmentIndex === 0 
                      ? 'bg-white shadow-[0_0_15px_#fff] z-10' 
                      : 'bg-accent-primary shadow-[0_0_10px_var(--color-accent-primary)]'
                  }`}
                />
              )}
              {isFood && (
                <motion.div 
                  animate={{ scale: [0.8, 1.1, 0.8] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-[2px] bg-accent-secondary rounded-full shadow-[0_0_15px_var(--color-accent-secondary)]"
                />
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {status !== GameStatus.PLAYING && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm p-8 text-center"
          >
            {status === GameStatus.IDLE && (
              <div className="space-y-6">
                <div className="w-16 h-16 mx-auto bg-accent-primary/10 rounded-full flex items-center justify-center border border-accent-primary/50 shadow-[0_0_30px_rgba(0,242,255,0.2)]">
                  <Zap className="text-accent-primary" size={32} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-widest text-white mt-4">NEON_SESSION</h2>
                <button 
                  onClick={resetGame}
                  className="bg-accent-primary text-bg font-bold px-10 py-3 rounded hover:scale-105 transition-transform shadow-[0_0_20px_var(--color-accent-primary)]"
                >
                  INITIALIZE
                </button>
              </div>
            )}

            {status === GameStatus.GAME_OVER && (
              <div className="space-y-6">
                <div className="text-accent-secondary font-black text-2xl uppercase tracking-tighter italic">GAME OVER</div>
                <div className="space-y-1">
                  <p className="text-text-muted text-[10px] uppercase tracking-widest">Final Data Score</p>
                  <p className="text-4xl font-mono text-white tracking-widest leading-none">{score.toString().padStart(6, '0')}</p>
                </div>
                <button 
                  onClick={resetGame}
                  className="flex items-center gap-2 bg-white text-bg font-bold px-8 py-3 rounded hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)] mx-auto"
                >
                  <RotateCcw size={18} />
                  RESTART
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
