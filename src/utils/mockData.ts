import { Region, Currency } from '@/types';
import type { FilmProduct, PricePoint } from '@/types';

// Helper to generate price history with trends
const genHist = (
  basePrice: number,
  trend: 'up' | 'down' | 'stable' = 'stable'
): PricePoint[] => {
  const history: PricePoint[] = [];
  const now = new Date();

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i * 7);

    let amount = basePrice;
    if (trend === 'down') amount = basePrice + i * 0.5;
    if (trend === 'up') amount = basePrice - i * 0.5;

    history.push({
      recorded_at: date.toISOString(),
      amount: Number(amount.toFixed(2)),
      currency: Currency.EUR,
      in_stock: true,
    });
  }

  return history;
};

export const mockFilms: FilmProduct[] = [
  {
    id: 'kodak-portra-400',
    brand: 'KODAK',
    name: 'Portra 400',
    type: 'Color Negative',
    barcodes: ['074192114024'],
    listings: [
      {
        region: Region.EU,
        vendor_name: 'FotoImpex',
        vendor_product_id: 'K400PRT135-36',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 400,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 19.95, currency: Currency.EUR },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(19.95, 'down'),
      },
      {
        region: Region.EU,
        vendor_name: 'Macodirect',
        vendor_product_id: 'PORTRA400-36',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 400,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 21.5, currency: Currency.EUR },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(21.5, 'stable'),
      },
      {
        region: Region.EU,
        vendor_name: 'Analogue Amsterdam',
        vendor_product_id: 'KP400-35',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 400,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 20.75, currency: Currency.EUR },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(20.75, 'up'),
      },
      {
        region: Region.USA,
        vendor_name: 'B&H Photo',
        vendor_product_id: 'KOPORTA40036',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 400,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 22.99, currency: Currency.USD },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(22.99, 'stable'),
      },
      {
        region: Region.UK,
        vendor_name: 'Analogue Wonderland',
        vendor_product_id: 'KODAK-PORTRA-400',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 400,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 18.5, currency: Currency.GBP },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(18.5, 'down'),
      },
    ],
  },
  {
    id: 'ilford-hp5',
    brand: 'ILFORD',
    name: 'HP5 Plus',
    type: 'B&W Negative',
    barcodes: ['019498506932'],
    listings: [
      {
        region: Region.EU,
        vendor_name: 'FotoImpex',
        vendor_product_id: 'ILFORD-HP5-135-36',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 400,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 8.95, currency: Currency.EUR },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(8.95, 'stable'),
      },
      {
        region: Region.EU,
        vendor_name: 'Macodirect',
        vendor_product_id: 'HP5PLUS-36',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 400,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 9.2, currency: Currency.EUR },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(9.2, 'up'),
      },
      {
        region: Region.USA,
        vendor_name: 'B&H Photo',
        vendor_product_id: 'ILHP5PL13536',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 400,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 10.99, currency: Currency.USD },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(10.99, 'stable'),
      },
    ],
  },
  {
    id: 'fuji-velvia-50',
    brand: 'FUJIFILM',
    name: 'Velvia 50',
    type: 'Slide',
    barcodes: ['074101111811'],
    listings: [
      {
        region: Region.EU,
        vendor_name: 'FotoImpex',
        vendor_product_id: 'FUJI-VELVIA50-135-36',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 50,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 16.5, currency: Currency.EUR },
        availability: 'Out of Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(16.5, 'up'),
      },
      {
        region: Region.USA,
        vendor_name: 'B&H Photo',
        vendor_product_id: 'FUVELVIA5013536',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 50,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 19.99, currency: Currency.USD },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(19.99, 'stable'),
      },
    ],
  },
  {
    id: 'cinestill-800t',
    brand: 'CINESTILL',
    name: '800T',
    type: 'Motion Picture',
    barcodes: ['850027640013'],
    listings: [
      {
        region: Region.EU,
        vendor_name: 'Analogue Amsterdam',
        vendor_product_id: 'CINE-800T-35',
        url: 'https://example.com',
        film_format: '35mm',
        iso: 800,
        packaging: 'Roll',
        count: 36,
        length: null,
        price: { amount: 16.95, currency: Currency.EUR },
        availability: 'In Stock',
        last_scraped: new Date().toISOString(),
        history: genHist(16.95, 'down'),
      },
    ],
  },
];
