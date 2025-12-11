import type { Listing } from '@/types';
import styles from '../FilmCard.module.css';

interface VendorCarouselProps {
  listings: Listing[];
  currencySymbol: string;
}

/**
 * VendorCarousel - Scrollable horizontal list of vendor prices for Compare Mode
 * 
 * Private component for FilmCard - handles the vendor price carousel with overflow scrolling
 */
export default function VendorCarousel({
  listings,
  currencySymbol,
}: VendorCarouselProps) {
  if (listings.length === 0) {
    return (
      <span className={styles.oos} style={{ textAlign: 'right' }}>
        Unavailable
      </span>
    );
  }

  return (
    <div className={styles.carouselMask}>
      <div className={styles.carousel} data-testid="vendor-carousel">
        {listings.map((listing, i) => (
          <div key={i} className={styles.vendorCard}>
            <span className={styles.vendorPrice}>
              {currencySymbol}
              {listing.price.amount.toFixed(2)}
            </span>
            <span className={styles.vendorName}>{listing.vendor_name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
