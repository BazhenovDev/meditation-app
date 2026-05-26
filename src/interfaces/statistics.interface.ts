export interface StatisticsResponseInterface {
  "total_anxiety": number,
  "total_calm": number,
  "total_focus": number,
  "total_minutes": number,
  "total_relax": number
}

export interface StatisticsInterface {
  name: string,
  value: number,
  topColor: string,
  bottomColor: string,
}
