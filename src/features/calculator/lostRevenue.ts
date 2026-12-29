export type LostRevenueInput = {
  missedPerWeek: number
  averageValue: number
  /** 0 to 100: how many of those callers would have bought. */
  buyRate: number
  locations: number
}

const WEEKS_PER_YEAR = 52

export function lostRevenue({ missedPerWeek, averageValue, buyRate, locations }: LostRevenueInput) {
  const salesPerYear = missedPerWeek * (buyRate / 100) * locations * WEEKS_PER_YEAR
  return {
    salesPerYear: Math.round(salesPerYear),
    perYear: Math.round(salesPerYear * averageValue),
    perMonth: Math.round((salesPerYear * averageValue) / 12),
  }
}
