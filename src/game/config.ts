import type { TetrominoType } from './types.ts'

export const BOARD_WIDTH = 10
export const BOARD_HEIGHT = 20
export const CELL_SIZE = 32
export const BOARD_PIXEL_WIDTH = BOARD_WIDTH * CELL_SIZE
export const BOARD_PIXEL_HEIGHT = BOARD_HEIGHT * CELL_SIZE
export const PANEL_WIDTH = 240
export const CANVAS_PADDING = 20
export const CANVAS_WIDTH = BOARD_PIXEL_WIDTH
export const CANVAS_HEIGHT = BOARD_PIXEL_HEIGHT

export const PIECE_COLORS: Record<TetrominoType, string> = {
  I: '#22d3ee',
  O: '#facc15',
  T: '#c084fc',
  S: '#4ade80',
  Z: '#f87171',
  J: '#60a5fa',
  L: '#fb923c',
}

export const TYPE_SCORE = {
  single: 100,
  double: 300,
  triple: 500,
  tetris: 800,
} as const

export const BASE_DROP_INTERVAL = 800
export const MIN_DROP_INTERVAL = 120
export const DROP_INTERVAL_STEP = 60
export const LEVEL_LINES_STEP = 10
export const NEXT_QUEUE_SIZE = 5
