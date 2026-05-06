import type { NavigationInterface } from '@/interfaces/navigation.interface'

export const navigation: NavigationInterface[] = [
  {
    title: 'Медитация',
    id: 1,
    icon: {
      size: 24,
      type: 'meditation',
    },
    path: '/main/meditation',
  },
  {
    title: 'Статистика',
    id: 2,
    icon: {
      size: 24,
      type: 'stat',
    },
    path: '/main/statistics',
  },
  {
    title: 'Выход',
    id: 3,
    icon: {
      size: 21,
      type: 'logout',
    },
    path: '/logout',
  },
]
