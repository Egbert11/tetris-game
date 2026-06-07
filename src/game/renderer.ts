import type { Board, GameSnapshot, GameStatus, Piece, TetrominoType } from './types.ts'
import { BOARD_HEIGHT, BOARD_WIDTH, CELL_SIZE, PIECE_COLORS } from './config.ts'
import { getShape } from './piece.ts'

interface RendererOptions {
  canvas: HTMLCanvasElement
  statusEl: HTMLElement
  scoreEl: HTMLElement
  levelEl: HTMLElement
  linesEl: HTMLElement
  nextEl: HTMLElement
}

export class Renderer {
  private readonly ctx: CanvasRenderingContext2D
  private readonly canvas: HTMLCanvasElement
  private readonly statusEl: HTMLElement
  private readonly scoreEl: HTMLElement
  private readonly levelEl: HTMLElement
  private readonly linesEl: HTMLElement
  private readonly nextEl: HTMLElement

  constructor(options: RendererOptions) {
    const context = options.canvas.getContext('2d')
    if (!context) {
      throw new Error('Canvas rendering context is unavailable')
    }

    this.ctx = context
    this.canvas = options.canvas
    this.statusEl = options.statusEl
    this.scoreEl = options.scoreEl
    this.levelEl = options.levelEl
    this.linesEl = options.linesEl
    this.nextEl = options.nextEl
  }

  resize(): void {
    this.canvas.width = BOARD_WIDTH * CELL_SIZE
    this.canvas.height = BOARD_HEIGHT * CELL_SIZE
  }

  render(snapshot: GameSnapshot): void {
    this.drawBoard(snapshot.board)
    this.drawPiece(snapshot.active)
    this.renderHud(snapshot)
    this.renderOverlay(snapshot.status)
  }

  private drawBoard(board: Board): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    this.ctx.fillStyle = '#0f172a'
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    for (let y = 0; y < board.length; y += 1) {
      for (let x = 0; x < board[y].length; x += 1) {
        const cell = board[y][x]
        this.drawGridCell(x, y, cell)
      }
    }
  }

  private drawPiece(piece: Piece): void {
    const shape = getShape(piece)

    for (let y = 0; y < shape.length; y += 1) {
      for (let x = 0; x < shape[y].length; x += 1) {
        if (!shape[y][x]) {
          continue
        }

        this.drawGridCell(piece.x + x, piece.y + y, piece.type)
      }
    }
  }

  private drawGridCell(x: number, y: number, cell: TetrominoType | null): void {
    if (y < 0) {
      return
    }

    const px = x * CELL_SIZE
    const py = y * CELL_SIZE

    this.ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)'
    this.ctx.strokeRect(px, py, CELL_SIZE, CELL_SIZE)

    if (!cell) {
      return
    }

    this.ctx.fillStyle = PIECE_COLORS[cell]
    this.ctx.fillRect(px + 1, py + 1, CELL_SIZE - 2, CELL_SIZE - 2)
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.16)'
    this.ctx.fillRect(px + 1, py + 1, CELL_SIZE - 2, Math.max(4, CELL_SIZE * 0.18))
  }

  private renderHud(snapshot: GameSnapshot): void {
    this.scoreEl.textContent = String(snapshot.score)
    this.levelEl.textContent = String(snapshot.level)
    this.linesEl.textContent = String(snapshot.lines)
    this.statusEl.textContent =
      snapshot.status === 'playing' ? 'Playing' : snapshot.status === 'paused' ? 'Paused' : 'Game Over'
    this.nextEl.innerHTML = this.renderNextQueue(snapshot.nextQueue)
  }

  private renderNextQueue(queue: TetrominoType[]): string {
    return queue
      .slice(0, 3)
      .map((type) => `<span class="next-piece next-piece--${type}">${type}</span>`)
      .join('')
  }

  private renderOverlay(status: GameStatus): void {
    const overlay = document.querySelector<HTMLElement>('#overlay')
    if (!overlay) {
      return
    }

    overlay.textContent =
      status === 'paused' ? '已暂停' : status === 'gameover' ? '游戏结束，按 R 重开' : ''
    overlay.classList.toggle('visible', status !== 'playing')
  }
}
