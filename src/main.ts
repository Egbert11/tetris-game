import './style.css'
import { actionFromKey } from './game/input.ts'
import { Renderer } from './game/renderer.ts'
import { TetrisGame } from './game/engine.ts'
import { BOARD_PIXEL_WIDTH, BOARD_PIXEL_HEIGHT } from './game/config.ts'
import { SoundManager } from './game/audio.ts'

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) {
  throw new Error('App root not found')
}

app.innerHTML = `
  <div class="game-shell">
    <aside class="hud-panel">
      <h1>俄罗斯方块</h1>
      <p class="hud-subtitle">Vite + TypeScript + Canvas</p>

      <div class="hud-grid">
        <div class="hud-card">
          <span>分数</span>
          <strong id="score">0</strong>
        </div>
        <div class="hud-card">
          <span>等级</span>
          <strong id="level">1</strong>
        </div>
        <div class="hud-card">
          <span>消除行数</span>
          <strong id="lines">0</strong>
        </div>
        <div class="hud-card">
          <span>状态</span>
          <strong id="status">Playing</strong>
        </div>
      </div>

      <section class="hud-section">
        <h2>操作</h2>
        <ul class="controls-list">
          <li>← → 移动</li>
          <li>↓ 软降</li>
          <li>↑ 旋转</li>
          <li>空格 硬降</li>
          <li>P 暂停/继续</li>
          <li>R 重新开始</li>
          <li>M 静音/取消静音</li>
        </ul>
      </section>

      <section class="hud-section hud-actions">
        <button id="mute" class="hud-button" type="button">声音：开</button>
      </section>

      <section class="hud-section">
        <h2>下一个</h2>
        <div id="next" class="next-queue"></div>
      </section>
    </aside>

    <main class="stage">
      <div class="board-frame">
        <canvas id="game" aria-label="Tetris game board"></canvas>
        <div id="overlay" class="overlay"></div>
      </div>
    </main>
  </div>
`


const sound = new SoundManager()
const game = new TetrisGame((effect) => sound.play(effect))
const canvas = document.querySelector<HTMLCanvasElement>('#game')
const scoreEl = document.querySelector<HTMLElement>('#score')
const levelEl = document.querySelector<HTMLElement>('#level')
const linesEl = document.querySelector<HTMLElement>('#lines')
const statusEl = document.querySelector<HTMLElement>('#status')
const nextEl = document.querySelector<HTMLElement>('#next')
const muteButton = document.querySelector<HTMLButtonElement>('#mute')

if (!canvas || !scoreEl || !levelEl || !linesEl || !statusEl || !nextEl || !muteButton) {
  throw new Error('Required game elements are missing')
}

const renderer = new Renderer({
  canvas,
  statusEl,
  scoreEl,
  levelEl,
  linesEl,
  nextEl,
})

renderer.resize()
canvas.width = BOARD_PIXEL_WIDTH
canvas.height = BOARD_PIXEL_HEIGHT
canvas.style.width = `${BOARD_PIXEL_WIDTH}px`
canvas.style.height = `${BOARD_PIXEL_HEIGHT}px`

let lastFrame = performance.now()
let pausedByVisibility = false
let muted = false

const muteButtonEl = muteButton

function syncMuteButton(): void {
  muteButtonEl.textContent = muted ? '声音：关' : '声音：开'
}

function setMuted(value: boolean): void {
  muted = value
  if (muted) {
    sound.mute()
  } else {
    sound.unmute()
  }
  syncMuteButton()
}

syncMuteButton()

function frame(now: number): void {
  const delta = now - lastFrame
  lastFrame = now
  game.tick(delta)
  renderer.render(game.snapshot())
  requestAnimationFrame(frame)
}

window.addEventListener('keydown', (event) => {
  const action = actionFromKey(event)
  if (!action) {
    return
  }

  if (action === 'muteToggle') {
    setMuted(!muted)
    return
  }

  game.handleAction(action)
  renderer.render(game.snapshot())
})

muteButton.addEventListener('click', () => {
  setMuted(!muted)
})

window.addEventListener('blur', () => {
  pausedByVisibility = game.snapshot().status === 'playing'
  if (pausedByVisibility) {
    game.handleAction('pauseToggle')
  }
})

window.addEventListener('focus', () => {
  if (pausedByVisibility && game.snapshot().status === 'paused') {
    game.handleAction('pauseToggle')
  }
  pausedByVisibility = false
})

requestAnimationFrame(frame)
renderer.render(game.snapshot())
