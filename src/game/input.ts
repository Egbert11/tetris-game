import type { Action } from './types.ts'

const KEY_MAP: Record<string, Action> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowDown: 'softDrop',
  ArrowUp: 'rotate',
  Space: 'hardDrop',
  KeyP: 'pauseToggle',
  KeyR: 'restart',
  KeyM: 'muteToggle',
}

export function actionFromKey(event: KeyboardEvent): Action | null {
  if (event.code in KEY_MAP) {
    event.preventDefault()
    return KEY_MAP[event.code]
  }

  return null
}
