import { BASE_DROP_INTERVAL, DROP_INTERVAL_STEP, LEVEL_LINES_STEP, MIN_DROP_INTERVAL, TYPE_SCORE } from './config.ts'

export function calculateLevel(lines: number): number {
  return Math.floor(lines / LEVEL_LINES_STEP) + 1
}

export function calculateDropInterval(level: number): number {
  return Math.max(MIN_DROP_INTERVAL, BASE_DROP_INTERVAL - (level - 1) * DROP_INTERVAL_STEP)
}

export function calculateLineScore(linesCleared: number, level: number): number {
  const base =
    linesCleared === 1
      ? TYPE_SCORE.single
      : linesCleared === 2
        ? TYPE_SCORE.double
        : linesCleared === 3
          ? TYPE_SCORE.triple
          : TYPE_SCORE.tetris

  return base * level
}
