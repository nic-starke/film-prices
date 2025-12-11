import type {
  FilmProduct,
  REGION_SETTINGS,
  FilmCardMode,
} from '@/types';
import { Region } from '@/types';
import { useFilmCard } from './useFilmCard';
import FilmBadge from './components/FilmBadge';
import PriceDisplay from './components/PriceDisplay';
import VendorCarousel from './components/VendorCarousel';
import styles from './FilmCard.module.css';

interface FilmCardProps {
  film: FilmProduct;
  region?: Region; // Optional - defaults to EU, can be injected by Storybook global
  mode?: FilmCardMode;
  activeFormat?: string;
  isSelected?: boolean;
  isHighlighted?: boolean;
  highlightColor?: string;
  onSelect?: (film: FilmProduct) => void;
  onHighlight?: (film: FilmProduct | null) => void;
  regionSettings: typeof REGION_SETTINGS;
}

export default function FilmCard({
  film,
  region = Region.EU, // Default to EU if not provided
  mode = 'browse',
  activeFormat = '35mm',
  isSelected = false,
  isHighlighted = false,
  highlightColor,
  onSelect,
  onHighlight,
  regionSettings,
}: FilmCardProps) {
  // Use custom hook to handle data logic
  const { bestListing, allListings, isOOS, isUnavailable, bestPrice } = useFilmCard(
    film,
    region,
    activeFormat
  );

  const currencySymbol = regionSettings[region].symbol;

  // Click handler
  const handleCardClick = () => {
    if (mode === 'compare') {
      onHighlight?.(isHighlighted ? null : film);
    } else {
      onSelect?.(film);
    }
  };

  // Sorted listings for compare mode carousel (from hook)
  const sortedListings = allListings;

  // Border styling
  const borderColor = highlightColor || 'var(--border-color)';
  const shadowStyle =
    isHighlighted && mode === 'compare'
      ? `0 0 0 3px ${highlightColor}, 0 4px 12px rgba(0,0,0,0.1)`
      : 'none';

  // Build CSS module classNames
  const cardClasses = [
    styles.card,
    isSelected && styles.selected,
    isUnavailable && styles.unavailable,
    !isUnavailable && isOOS && styles.oos,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={cardClasses}
      onClick={handleCardClick}
      style={{
        borderColor: borderColor,
        boxShadow: shadowStyle,
        zIndex: isHighlighted || isSelected ? 2 : 1,
      }}
    >
      {/* Badge Container */}
      <FilmBadge type={film.type} iso={film.listings[0]?.iso || '-'} />

      {/* Brand and Name */}
      <div className={styles.midInfo}>
        <span className={styles.brand}>{film.brand}</span>
        <span className={styles.name}>{film.name}</span>
      </div>

      {/* Right Section */}
      <div className={styles.rightSection}>
        {mode === 'browse' ? (
          // BROWSE MODE: Price + Trend
          <PriceDisplay
            price={bestPrice}
            priceHistory={bestListing?.history || []}
            currencySymbol={currencySymbol}
            isOOS={isOOS}
          />
        ) : (
          // COMPARE MODE: Scrollable Carousel
          <VendorCarousel listings={sortedListings} currencySymbol={currencySymbol} />
        )}
      </div>

      {/* Overlay Reason Text */}
      {(isUnavailable || isOOS) && (
        <div className={styles.overlayReason}>
          {isUnavailable ? `Format unavailable` : 'Out of stock'}
        </div>
      )}
    </div>
  );
}
