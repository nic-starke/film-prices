import type { Meta, StoryObj } from '@storybook/react';
import PriceDisplay from './PriceDisplay';
import type { PricePoint } from '@/types';
import { Currency } from '@/types';

const meta = {
  title: 'Components/FilmCard/PriceDisplay',
  component: PriceDisplay,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Private sub-component that displays price and trend indicator for Browse Mode. Shows formatted price with currency symbol and a trend arrow based on price history.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    price: {
      control: 'object',
      description: 'Price object with amount and currency',
    },
    priceHistory: {
      control: 'object',
      description: 'Array of historical price points for trend calculation',
    },
    currencySymbol: {
      control: 'text',
      description: 'Currency symbol to display (€, $, £)',
    },
    isOOS: {
      control: 'boolean',
      description: 'Whether the item is out of stock',
    },
  },
} satisfies Meta<typeof PriceDisplay>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================
// PRICE TREND VARIATIONS
// ============================================

// Mock price histories
const priceHistoryUp: PricePoint[] = [
  { recorded_at: '2024-01-01', amount: 18.99, currency: Currency.EUR, in_stock: true },
  { recorded_at: '2024-02-01', amount: 19.50, currency: Currency.EUR, in_stock: true },
  { recorded_at: '2024-03-01', amount: 19.95, currency: Currency.EUR, in_stock: true },
];

const priceHistoryDown: PricePoint[] = [
  { recorded_at: '2024-01-01', amount: 19.95, currency: Currency.EUR, in_stock: true },
  { recorded_at: '2024-02-01', amount: 19.50, currency: Currency.EUR, in_stock: true },
  { recorded_at: '2024-03-01', amount: 18.99, currency: Currency.EUR, in_stock: true },
];

const priceHistoryStable: PricePoint[] = [
  { recorded_at: '2024-01-01', amount: 19.95, currency: Currency.EUR, in_stock: true },
  { recorded_at: '2024-02-01', amount: 19.95, currency: Currency.EUR, in_stock: true },
  { recorded_at: '2024-03-01', amount: 19.95, currency: Currency.EUR, in_stock: true },
];

/**
 * Price with upward trend (red arrow up)
 */
export const TrendUp: Story = {
  args: {
    price: { amount: 19.95, currency: 'EUR' },
    priceHistory: priceHistoryUp,
    currencySymbol: '€',
    isOOS: false,
  },
};

/**
 * Price with downward trend (green arrow down)
 */
export const TrendDown: Story = {
  args: {
    price: { amount: 18.99, currency: 'EUR' },
    priceHistory: priceHistoryDown,
    currencySymbol: '€',
    isOOS: false,
  },
};

/**
 * Price with stable trend (gray dash)
 */
export const TrendStable: Story = {
  args: {
    price: { amount: 19.95, currency: 'EUR' },
    priceHistory: priceHistoryStable,
    currencySymbol: '€',
    isOOS: false,
  },
};

// ============================================
// CURRENCY VARIATIONS
// ============================================

/**
 * Euro pricing
 */
export const EuroPricing: Story = {
  args: {
    price: { amount: 19.95, currency: 'EUR' },
    priceHistory: priceHistoryStable,
    currencySymbol: '€',
    isOOS: false,
  },
};

/**
 * US Dollar pricing
 */
export const DollarPricing: Story = {
  args: {
    price: { amount: 21.99, currency: 'USD' },
    priceHistory: priceHistoryDown,
    currencySymbol: '$',
    isOOS: false,
  },
};

/**
 * British Pound pricing
 */
export const PoundPricing: Story = {
  args: {
    price: { amount: 17.50, currency: 'GBP' },
    priceHistory: priceHistoryUp,
    currencySymbol: '£',
    isOOS: false,
  },
};

// ============================================
// SPECIAL STATES
// ============================================

/**
 * Out of Stock - shows "Out of Stock" label instead of trend
 */
export const OutOfStock: Story = {
  args: {
    price: { amount: 19.95, currency: 'EUR' },
    priceHistory: priceHistoryStable,
    currencySymbol: '€',
    isOOS: true,
  },
};

/**
 * No price data - shows dash
 */
export const NoPrice: Story = {
  args: {
    price: null,
    priceHistory: [],
    currencySymbol: '€',
    isOOS: false,
  },
};

/**
 * No price history - shows price but no trend indicator
 */
export const NoPriceHistory: Story = {
  args: {
    price: { amount: 19.95, currency: 'EUR' },
    priceHistory: [],
    currencySymbol: '€',
    isOOS: false,
  },
};

// ============================================
// PRICE RANGES
// ============================================

/**
 * Budget pricing (under $15)
 */
export const BudgetPrice: Story = {
  args: {
    price: { amount: 9.99, currency: 'USD' },
    priceHistory: priceHistoryDown,
    currencySymbol: '$',
    isOOS: false,
  },
};

/**
 * Premium pricing (over $30)
 */
export const PremiumPrice: Story = {
  args: {
    price: { amount: 45.99, currency: 'USD' },
    priceHistory: priceHistoryUp,
    currencySymbol: '$',
    isOOS: false,
  },
};

// ============================================
// COMPLETE COMPARISON
// ============================================

/**
 * All trend variations side by side
 */
export const AllTrends = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
      <div>
        <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold', color: '#ef4444' }}>
          ↑ Trend Up
        </p>
        <PriceDisplay
          price={{ amount: 19.95, currency: 'EUR' }}
          priceHistory={priceHistoryUp}
          currencySymbol="€"
          isOOS={false}
        />
      </div>
      <div>
        <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold', color: '#10b981' }}>
          ↓ Trend Down
        </p>
        <PriceDisplay
          price={{ amount: 18.99, currency: 'EUR' }}
          priceHistory={priceHistoryDown}
          currencySymbol="€"
          isOOS={false}
        />
      </div>
      <div>
        <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold', color: '#6b7280' }}>
          — Stable
        </p>
        <PriceDisplay
          price={{ amount: 19.95, currency: 'EUR' }}
          priceHistory={priceHistoryStable}
          currencySymbol="€"
          isOOS={false}
        />
      </div>
      <div>
        <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold', color: '#ef4444' }}>
          Out of Stock
        </p>
        <PriceDisplay
          price={{ amount: 19.95, currency: 'EUR' }}
          priceHistory={priceHistoryStable}
          currencySymbol="€"
          isOOS={true}
        />
      </div>
    </div>
  ),
};
