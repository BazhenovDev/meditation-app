export interface NavigationInterface {
  id: number
  title: string
  icon: Icon
  path: string
}

interface Icon {
  size: number
  type: string
}
