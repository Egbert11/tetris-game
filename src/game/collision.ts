import type { Board, Piece } from './types.ts'
import { BOARD_HEIGHT, BOARD_WIDTH } from './config.ts'
import { getShape } from './piece.ts'

export function canPlace(board: Board, piece: Piece): boolean {
  const shape = getShape(piece)

  for (let y = 0; y < shape.length; y += 1) {
    for (let x = 0; x < shape[y].length; x += 1) {
      if (!shape[y][x]) {
        continue
      }

      const boardX = piece.x + x
      const boardY = piece.y + y

      if (boardX < 0 || boardX >= BOARD_WIDTH || boardY >= BOARD_HEIGHT) {
        return false
      }

      if (boardY >= 0 && board[boardY][boardX] !== null) {
        return false
      }
    }
  }

  return true
}
