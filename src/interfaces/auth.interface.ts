import type { UserInterface } from '@/interfaces/user.interface.ts'

export interface AuthInterface {
  data?: {
    token: string
    user: UserInterface
  }
  message: string
  status: string
}

export interface RegisterInterface {
  data?: {
    email: string
    id: number
    username: string
  }
  message: string
  status: string
}
