import { MoveDown, MoveUp, Minus } from 'lucide-react';
import type { PricePoint } from '../types';

/**
 * Analyzes price history and determines trend direction
 * @param history Array of price points sorted by date (newest first)
 * @returns 'up' | 'down' | 'stable'
 */
export const calculatePriceTrend = (
  history: PricePoint[]
): 'up' | 'down' | 'stable' => {
  if (!history || history.length < 2) return 'stable';

  const current = history[0]?.amount;
  const previous = history[1]?.amount;
  
  if (!current || !previous) return 'stable';
  
  const threshold = 0.01; // 1 cent threshold

  if (current > previous + threshold) return 'up';
  if (current < previous - threshold) return 'down';
  return 'stable';
};

/**
 * Gets the appropriate trend icon component based on price history
 * @param history Array of price points
 * @param className Optional CSS class for the icon
 */
export const getTrendIcon = (history: PricePoint[], className?: string) => {
  const trend = calculatePriceTrend(history);

  switch (trend) {
    case 'up':
      return <MoveUp size={14} color="#ef4444" className={className} />;
    case 'down':
      return <MoveDown size={14} color="#22c55e" className={className} />;
    case 'stable':
    default:
      return <Minus size={14} className={className} />;
  }
};

/**
 * Formats a price with currency symbol
 * @param price Numeric price value
 * @param symbol Currency symbol to display
 */
export const formatPrice = (price: number, symbol: string): string => {
  return `${symbol}${price.toFixed(2)}`;
};
