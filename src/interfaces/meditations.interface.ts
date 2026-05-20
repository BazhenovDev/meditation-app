export interface Meditation {
  id: number,
  created_at: string,
  updated_at: string,
  title: string,
  description: string,
  duration_min: number,
}

export interface MeditationsList {
  data: {
    meditations: Meditation[],
  },
  status: string
}

export interface MeditationState {
  data?: {
    stat: {
      id: number
      created_at: Date
      updated_at: Date
      user_id: number
      date: string
      duration_min: number
      feeling_calm: number
      feeling_relax: number
      feeling_focus: number
      feeling_anxiety: number
    }
  }
  message: string
  status: string
}
