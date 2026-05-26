import type { StateInterface } from '@/interfaces/states.interface'

export enum STATE_TYPE {
  CALM = 'feeling_calm',
  RELAX = 'feeling_relax',
  FOCUS = 'feeling_focus',
  ANXIETY = 'feeling_anxiety',
  MINUTES = 'duration_min'
}


export const states: StateInterface[] = [
  {
    id: 1,
    icon: 'calm',
    title: 'Спокойно',
    state: STATE_TYPE.CALM
  },
  {
    id: 2,
    icon: 'relax',
    title: 'Расслабленно',
    state: STATE_TYPE.RELAX
  },
  {
    id: 3,
    icon: 'focus',
    title: 'Фокусировано',
    state: STATE_TYPE.FOCUS
  },
  {
    id: 4,
    icon: 'anxious',
    title: 'Тревожно',
    state: STATE_TYPE.ANXIETY
  },
]
