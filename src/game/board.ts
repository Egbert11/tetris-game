import type { Board } from './types.ts'
import { BOARD_HEIGHT, BOARD_WIDTH } from './config.ts'

export function createBoard(): Board {
  return Array.from({ length: BOARD_HEIGHT }, () => createRow())
}

export function clearFullLines(board: Board): number {
  let cleared = 0

  for (let y = board.length - 1; y >= 0; y -= 1) {
    if (board[y].every((cell) => cell !== null)) {
      board.splice(y, 1)
      board.unshift(createRow())
      cleared += 1
      y += 1
    }
  }

  return cleared
}

function createRow() {
  return Array.from({ length: BOARD_WIDTH }, () => null)
}

