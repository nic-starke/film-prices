import { getTrendIcon, formatPrice } from '@/utils/priceUtils.tsx';
import type { PricePoint } from '@/types';
import styles from '../FilmCard.module.css';

interface PriceDisplayProps {
  price: { amount: number; currency: string } | null;
  priceHistory: PricePoint[];
  currencySymbol: string;
  isOOS: boolean;
}

/**
 * PriceDisplay - Shows price and trend arrow for Browse Mode
 * 
 * Private component for FilmCard - handles price formatting and trend visualization
 */
export default function PriceDisplay({
  price,
  priceHistory,
  currencySymbol,
  isOOS,
}: PriceDisplayProps) {
  const priceClasses = [styles.price, isOOS && styles.oosText]
    .filter(Boolean)
    .join(' ');

  if (!price) {
    return <span className={styles.oos}>-</span>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
      <div className={priceClasses}>
        {formatPrice(price.amount, currencySymbol)}
      </div>
      {isOOS ? (
        <span className={styles.oosLabel}>Out of Stock</span>
      ) : (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            marginTop: 2,
          }}
        >
          {getTrendIcon(priceHistory)}
        </div>
      )}
    </div>
  );
}
