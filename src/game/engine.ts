import { BOARD_HEIGHT, NEXT_QUEUE_SIZE } from './config.ts'
import { canPlace } from './collision.ts'
import { clearFullLines, createBoard } from './board.ts'
import { calculateDropInterval, calculateLineScore, calculateLevel } from './scoring.ts'
import { createPiece, getShape, randomType, rotatedPiece } from './piece.ts'
import type { Action, Board, GameSnapshot, GameStatus, Piece, TetrominoType } from './types.ts'
import type { SoundEffect } from './audio.ts'

export interface GameState {
  board: Board
  active: Piece
  nextQueue: TetrominoType[]
  score: number
  level: number
  lines: number
  status: GameStatus
  dropTimer: number
  dropInterval: number
}

export class TetrisGame {
  state: GameState
  private readonly onSound: (effect: SoundEffect) => void

  constructor(onSound: (effect: SoundEffect) => void = () => {}) {
    this.onSound = onSound
    this.state = this.createInitialState()
  }

  restart(): void {
    this.state = this.createInitialState()
    this.onSound('restart')
  }

  tick(deltaMs: number): void {
    if (this.state.status !== 'playing') {
      return
    }

    this.state.dropTimer += deltaMs

    while (this.state.dropTimer >= this.state.dropInterval) {
      this.state.dropTimer -= this.state.dropInterval
      if (!this.softDropInternal()) {
        break
      }
    }
  }

  handleAction(action: Action): void {
    if (action === 'restart') {
      this.restart()
      return
    }

    if (action === 'pauseToggle') {
      if (this.state.status === 'playing') {
        this.state.status = 'paused'
        this.onSound('pause')
      } else if (this.state.status === 'paused') {
        this.state.status = 'playing'
        this.onSound('resume')
      }
      return
    }

    if (this.state.status !== 'playing') {
      return
    }

    switch (action) {
      case 'left':
        this.tryMove(-1, 0, 'move')
        break
      case 'right':
        this.tryMove(1, 0, 'move')
        break
      case 'softDrop':
        this.softDropInternal(true)
        break
      case 'rotate':
        this.tryRotate()
        break
      case 'hardDrop':
        this.hardDrop()
        break
    }
  }

  snapshot(): GameSnapshot {
    return {
      board: this.state.board,
      active: this.state.active,
      nextQueue: this.state.nextQueue,
      score: this.state.score,
      level: this.state.level,
      lines: this.state.lines,
      status: this.state.status,
      dropInterval: this.state.dropInterval,
    }
  }

  private createInitialState(): GameState {
    const board = createBoard()
    const nextQueue = this.createQueue()
    const active = createPiece(this.consumeNextType(nextQueue))
    const state: GameState = {
      board,
      active,
      nextQueue,
      score: 0,
      level: 1,
      lines: 0,
      status: 'playing',
      dropTimer: 0,
      dropInterval: calculateDropInterval(1),
    }

    if (!canPlace(state.board, state.active)) {
      state.status = 'gameover'
      this.onSound('gameOver')
    }

    return state
  }

  private createQueue(): TetrominoType[] {
    return Array.from({ length: NEXT_QUEUE_SIZE }, () => randomType())
  }

  private consumeNextType(queue: TetrominoType[]): TetrominoType {
    const next = queue.shift()
    queue.push(randomType())
    return next ?? randomType()
  }

  private spawnNextPiece(): void {
    const type = this.consumeNextType(this.state.nextQueue)
    const piece = createPiece(type)
    piece.x = 3
    piece.y = 0
    this.state.active = piece

    if (!canPlace(this.state.board, this.state.active)) {
      this.state.status = 'gameover'
      this.onSound('gameOver')
    }
  }

  private tryMove(dx: number, dy: number, sound?: SoundEffect): boolean {
    const candidate: Piece = {
      ...this.state.active,
      x: this.state.active.x + dx,
      y: this.state.active.y + dy,
    }

    if (!canPlace(this.state.board, candidate)) {
      return false
    }

    this.state.active = candidate
    if (sound) {
      this.onSound(sound)
    }
    return true
  }

  private tryRotate(): boolean {
    const rotated = rotatedPiece(this.state.active)
    const kicks = [0, -1, 1, -2, 2]

    for (const offset of kicks) {
      const candidate: Piece = {
        ...rotated,
        x: rotated.x + offset,
      }

      if (canPlace(this.state.board, candidate)) {
        this.state.active = candidate
        this.onSound('rotate')
        return true
      }
    }

    return false
  }

  private softDropInternal(fromInput = false): boolean {
    if (this.tryMove(0, 1, fromInput ? 'softDrop' : undefined)) {
      if (fromInput) {
        this.state.score += 1
      }
      return true
    }

    this.lockPiece()
    return false
  }

  private hardDrop(): void {
    let dropped = 0
    while (this.tryMove(0, 1)) {
      dropped += 1
    }

    if (dropped > 0) {
      this.onSound('hardDrop')
    }
    this.state.score += dropped * 2
    this.lockPiece()
  }

  private lockPiece(): void {
    const shape = getShape(this.state.active)

    for (let y = 0; y < shape.length; y += 1) {
      for (let x = 0; x < shape[y].length; x += 1) {
        if (!shape[y][x]) {
          continue
        }

        const boardX = this.state.active.x + x
        const boardY = this.state.active.y + y

        if (boardY >= 0 && boardY < BOARD_HEIGHT) {
          this.state.board[boardY][boardX] = this.state.active.type
        }
      }
    }

    const cleared = clearFullLines(this.state.board)
    if (cleared > 0) {
      const levelBeforeClear = this.state.level
      this.state.lines += cleared
      this.state.level = calculateLevel(this.state.lines)
      this.state.score += calculateLineScore(cleared, levelBeforeClear)
      this.state.dropInterval = calculateDropInterval(this.state.level)
      this.onSound('lineClear')
    }

    this.spawnNextPiece()
  }
}
