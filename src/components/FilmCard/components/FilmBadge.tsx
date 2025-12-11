import styles from '../FilmCard.module.css';

interface FilmBadgeProps {
  type: string;
  iso: number | string;
}

/**
 * FilmBadge - Displays the film type (B&W/Color Neg/Pos) and ISO rating
 * 
 * Private component for FilmCard - handles the colored badge logic and layout
 */
export default function FilmBadge({ type, iso }: FilmBadgeProps) {
  // Determine film type class
  const getTypeClass = (filmType: string): string => {
    if (filmType === 'B&W Negative') return 'bw';
    if (filmType === 'Color Negative') return 'color-neg';
    if (filmType === 'Slide') return 'color-pos';
    return 'special';
  };

  const typeClass = getTypeClass(type);

  // Type label split into two lines
  const getTypeLabel = (filmType: string): [string, string] => {
    if (filmType === 'B&W Negative') return ['B&W', 'Neg'];
    if (filmType === 'Color Negative') return ['Color', 'Neg'];
    if (filmType === 'Slide') return ['Color', 'Pos'];
    if (filmType === 'Motion Picture') return ['Motion', 'Picture'];
    return ['Special', ''];
  };

  const [typeLine1, typeLine2] = getTypeLabel(type);

  // Build CSS module classNames
  const badgeTypeClasses = [
    styles.badgeType,
    styles[`bg${typeClass.charAt(0).toUpperCase() + typeClass.slice(1).replace(/-/g, '')}`],
  ].join(' ');

  const typeStackClasses = [
    styles.typeStack,
    styles[typeClass.replace(/-/g, '')],
  ].join(' ');

  return (
    <div className={styles.badgeContainer}>
      <div className={badgeTypeClasses}>
        <div className={typeStackClasses}>
          <span>{typeLine1}</span>
          <span>{typeLine2}</span>
        </div>
      </div>
      <div className={styles.badgeIso}>{iso || '-'}</div>
    </div>
  );
}
