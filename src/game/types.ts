export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L'

export type Cell = TetrominoType | null

export type Board = Cell[][]

export type GameStatus = 'playing' | 'paused' | 'gameover'

export type Action =
  | 'left'
  | 'right'
  | 'softDrop'
  | 'rotate'
  | 'hardDrop'
  | 'pauseToggle'
  | 'restart'
  | 'muteToggle'

export interface Point {
  x: number
  y: number
}

export interface Piece {
  type: TetrominoType
  rotation: number
  x: number
  y: number
}

export interface GameSnapshot {
  board: Board
  active: Piece
  nextQueue: TetrominoType[]
  score: number
  level: number
  lines: number
  status: GameStatus
  dropInterval: number
}
