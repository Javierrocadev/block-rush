import { useState, useEffect, useRef } from "react";
import * as Haptics from "expo-haptics";
import {
  BLOCK_SIZE,
  INITIAL_TIME,
  STACK_SIZE,
  TICK_INTERVAL,
  TIME_BONUS_BASE,
  TIME_BONUS_DECAY,
  TIME_BONUS_MIN,
} from "../constants/game";
import type { Block, GameStatus, PlayerPosition } from "../types/game";

export const useGameState = () => {
  const [status, setStatus] = useState<GameStatus>("idle");
  const [stack, setStack] = useState<Block[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [bonusTime, setBonusTime] = useState(TIME_BONUS_BASE);
  const [playerPos, setPlayerPos] = useState<PlayerPosition>("left");

  const statusRef = useRef(status);
  statusRef.current = status;

  const randomBlock = (id: number, allowNone = false): Block => ({
    id,
    bar: allowNone
      ? "none"
      : (["left", "right"][Math.floor(Math.random() * 2)] as "left" | "right"),
  });

  const initStack = () => {
    const blocks = Array.from({ length: STACK_SIZE }, (_, i) =>
      i === 0 ? randomBlock(i, true) : randomBlock(i, false),
    );
    return blocks;
  };

  useEffect(() => {
    if (status !== "playing") return;
    const interval = setInterval(() => {
      if (statusRef.current !== "playing") return;
      setTimeLeft((prev) => {
        if (prev <= 0) {
          setStatus("gameover");
          return 0;
        }
        return prev - TICK_INTERVAL;
      });
    }, TICK_INTERVAL);
    return () => clearInterval(interval);
  }, [status]);

  const handleTap = (side: PlayerPosition) => {
    if (status !== "playing") return;
    setPlayerPos(side);

    const activeBlock = stack[0];
    if (!activeBlock) return;

    const nextId = stack[stack.length - 1].id + 1;
    const nextBlock = randomBlock(nextId);
    const newStack = [...stack.slice(1), nextBlock];

    const collision = newStack[0].bar === side;

    if (collision) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setStatus("gameover");
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setStack(newStack);
      setScore((prev) => prev + 1);
      setTimeLeft((prev) => Math.min(prev + bonusTime, INITIAL_TIME));
      setBonusTime((prev) => Math.max(prev * TIME_BONUS_DECAY, TIME_BONUS_MIN));
    }
  };

  const startGame = () => {
    setStack(initStack());
    setScore(0);
    setTimeLeft(INITIAL_TIME);
    setBonusTime(TIME_BONUS_BASE);
    setPlayerPos("left");
    setStatus("playing");
  };

  return {
    status,
    stack,
    score,
    timeLeft,
    playerPos,
    handleTap,
    startGame,
  };
};
