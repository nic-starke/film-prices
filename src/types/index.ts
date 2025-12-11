export enum Region {
  EU = 'EU',
  USA = 'USA',
  UK = 'UK',
}

export enum Currency {
  EUR = 'EUR',
  USD = 'USD',
  GBP = 'GBP',
}

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.EUR]: '€',
  [Currency.USD]: '$',
  [Currency.GBP]: '£',
};

export const REGION_SETTINGS: Record<
  Region,
  { currency: Currency; symbol: string; label: string; flag: string }
> = {
  [Region.EU]: {
    currency: Currency.EUR,
    symbol: CURRENCY_SYMBOLS[Currency.EUR],
    label: 'EU',
    flag: '🇪🇺',
  },
  [Region.USA]: {
    currency: Currency.USD,
    symbol: CURRENCY_SYMBOLS[Currency.USD],
    label: 'USA',
    flag: '🇺🇸',
  },
  [Region.UK]: {
    currency: Currency.GBP,
    symbol: CURRENCY_SYMBOLS[Currency.GBP],
    label: 'UK',
    flag: '🇬🇧',
  },
};

export interface PricePoint {
  recorded_at: string;
  amount: number;
  currency: Currency;
  in_stock: boolean;
}

export interface Listing {
  region: Region;
  vendor_name: string;
  vendor_product_id: string;
  url: string;
  film_format: string;
  iso: number;
  packaging: string;
  count: number | null; // exposures
  length: number | null; // meters
  price: {
    amount: number;
    currency: Currency;
  };
  availability: 'In Stock' | 'Out of Stock';
  last_scraped: string;
  history: PricePoint[];
}

export interface FilmProduct {
  id: string;
  brand: string;
  name: string;
  type: 'Color Negative' | 'B&W Negative' | 'Slide' | 'Motion Picture' | 'Other';
  barcodes: string[];
  listings: Listing[];
}

export type FilmCardMode = 'browse' | 'compare';
