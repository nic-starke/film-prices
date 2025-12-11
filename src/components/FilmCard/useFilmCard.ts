import { useMemo } from 'react';
import type { FilmProduct, Region, Listing } from '@/types';

interface UseFilmCardResult {
  bestListing: Listing | null;
  allListings: Listing[];
  isOOS: boolean;
  isUnavailable: boolean;
  bestPrice: { amount: number; currency: string } | null;
}

/**
 * Custom hook to handle FilmCard data logic
 * Filters, sorts, and determines availability status for a film product
 */
export const useFilmCard = (
  film: FilmProduct,
  region: Region,
  activeFormat?: string
): UseFilmCardResult => {
  return useMemo(() => {
    // Filter listings by region and format
    const filtered = film.listings.filter((listing: Listing) => {
      const matchesRegion = listing.region === region;
      const matchesFormat = !activeFormat || listing.film_format === activeFormat;
      return matchesRegion && matchesFormat;
    });

    // Check if format is unavailable (no listings at all)
    const isUnavailable = filtered.length === 0;

    // Sort by price (lowest first) and availability
    const sorted = [...filtered].sort((a, b) => {
      // Prioritize in-stock items
      if (a.availability === 'In Stock' && b.availability !== 'In Stock') return -1;
      if (a.availability !== 'In Stock' && b.availability === 'In Stock') return 1;
      
      // Then sort by price
      return a.price.amount - b.price.amount;
    });

    const bestListing = sorted[0] || null;
    const isOOS = bestListing ? bestListing.availability === 'Out of Stock' : false;
    const bestPrice = bestListing?.price || null;

    return {
      bestListing,
      allListings: sorted,
      isOOS,
      isUnavailable,
      bestPrice,
    };
  }, [film.listings, region, activeFormat]);
};
