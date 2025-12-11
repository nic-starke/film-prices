import type { Meta, StoryObj } from '@storybook/react';
import VendorCarousel from './VendorCarousel';
import type { Listing } from '@/types';
import { Currency, Region } from '@/types';

const meta = {
  title: 'Components/FilmCard/VendorCarousel',
  component: VendorCarousel,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Private sub-component that displays a horizontally scrollable list of vendor prices for Compare Mode. Automatically handles overflow scrolling when vendors exceed container width.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    listings: {
      control: 'object',
      description: 'Array of vendor listings to display',
    },
    currencySymbol: {
      control: 'text',
      description: 'Currency symbol to display (€, $, £)',
    },
  },
} satisfies Meta<typeof VendorCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

// Mock vendor listings
const createListing = (
  vendorName: string, 
  price: number, 
  availability: 'In Stock' | 'Out of Stock' = 'In Stock'
): Listing => ({
  region: Region.EU,
  vendor_name: vendorName,
  vendor_product_id: `${vendorName.toLowerCase().replace(/\s/g, '')}-${price}`,
  url: `https://${vendorName.toLowerCase().replace(/\s/g, '')}.com`,
  film_format: '35mm',
  iso: 400,
  packaging: 'Roll',
  count: 36,
  length: null,
  price: {
    amount: price,
    currency: Currency.EUR,
  },
  availability,
  last_scraped: '2024-03-01',
  history: [],
});

// ============================================
// VENDOR COUNT VARIATIONS
// ============================================

/**
 * Single Vendor - No scrolling needed
 */
export const SingleVendor: Story = {
  args: {
    listings: [createListing('Analogue Wonderland', 19.95)],
    currencySymbol: '€',
  },
};

/**
 * Three Vendors - Typical scenario
 */
export const ThreeVendors: Story = {
  args: {
    listings: [
      createListing('Analogue Wonderland', 19.95),
      createListing('Macodemy', 21.50),
      createListing('Fotoimpex', 18.99),
    ],
    currencySymbol: '€',
  },
};

/**
 * Five Vendors - Starting to need scroll on mobile
 */
export const FiveVendors: Story = {
  args: {
    listings: [
      createListing('Analogue Wonderland', 19.95),
      createListing('Macodemy', 21.50),
      createListing('Fotoimpex', 18.99),
      createListing('B&H Photo', 22.00),
      createListing('Freestyle Photo', 20.45),
    ],
    currencySymbol: '€',
  },
};

/**
 * Ten Vendors - Definitely requires scrolling
 */
export const TenVendors: Story = {
  args: {
    listings: Array(10).fill(null).map((_, i) => 
      createListing(`Vendor ${i + 1}`, 15 + i * 1.5)
    ),
    currencySymbol: '€',
  },
};

/**
 * Many Vendors (15) - Extensive scrolling demonstration
 */
export const ManyVendors: Story = {
  args: {
    listings: Array(15).fill(null).map((_, i) => 
      createListing(`Vendor ${i + 1}`, 10 + i * 0.5)
    ),
    currencySymbol: '€',
  },
  render: (args) => (
    <div style={{ maxWidth: '300px', border: '2px dashed #ccc', padding: '10px' }}>
      <p style={{ fontSize: '10px', marginBottom: '5px', color: '#666' }}>
        📏 Container: 300px | Scroll to see all 15 vendors →
      </p>
      <VendorCarousel {...args} />
    </div>
  ),
};

// ============================================
// CURRENCY VARIATIONS
// ============================================

/**
 * US Dollar pricing
 */
export const DollarPricing: Story = {
  args: {
    listings: [
      createListing('B&H Photo', 21.99),
      createListing('Adorama', 22.50),
      createListing('KEH Camera', 19.95),
    ],
    currencySymbol: '$',
  },
};

/**
 * British Pound pricing
 */
export const PoundPricing: Story = {
  args: {
    listings: [
      createListing('Analogue Wonderland', 17.50),
      createListing('Parallel', 18.00),
      createListing('Foto Konik', 16.95),
    ],
    currencySymbol: '£',
  },
};

// ============================================
// SPECIAL STATES
// ============================================

/**
 * No Listings - Shows "Unavailable"
 */
export const NoListings: Story = {
  args: {
    listings: [],
    currencySymbol: '€',
  },
};

/**
 * Mixed Availability - Some in stock, some out of stock
 * (Note: This component displays all listings; parent filters by availability)
 */
export const MixedAvailability: Story = {
  args: {
    listings: [
      createListing('Analogue Wonderland', 19.95, 'In Stock'),
      createListing('Macodemy', 21.50, 'Out of Stock'),
      createListing('Fotoimpex', 18.99, 'In Stock'),
      createListing('B&H Photo', 22.00, 'In Stock'),
    ],
    currencySymbol: '€',
  },
};

// ============================================
// PRICE RANGE DEMONSTRATIONS
// ============================================

/**
 * Wide Price Range - Shows sorting importance
 */
export const WidePriceRange: Story = {
  args: {
    listings: [
      createListing('Discount Store', 9.99),
      createListing('Average Store', 19.95),
      createListing('Premium Store', 29.99),
      createListing('Luxury Store', 49.99),
    ],
    currencySymbol: '€',
  },
};

/**
 * Close Price Range - Competitive market
 */
export const ClosePriceRange: Story = {
  args: {
    listings: [
      createListing('Vendor A', 19.95),
      createListing('Vendor B', 19.99),
      createListing('Vendor C', 20.00),
      createListing('Vendor D', 19.98),
    ],
    currencySymbol: '€',
  },
};

// ============================================
// CONSTRAINED CONTAINER DEMONSTRATION
// ============================================

/**
 * Mobile Width (320px) - Proves scrolling works on small screens
 */
export const MobileWidth: Story = {
  args: {
    listings: Array(8).fill(null).map((_, i) => 
      createListing(`Vendor ${i + 1}`, 15 + i * 2)
    ),
    currencySymbol: '€',
  },
  render: (args) => (
    <div style={{ maxWidth: '320px', border: '2px dashed #ccc', padding: '10px' }}>
      <p style={{ fontSize: '10px', marginBottom: '5px', color: '#666' }}>
        📱 Mobile: 320px width
      </p>
      <VendorCarousel {...args} />
    </div>
  ),
};

/**
 * Tablet Width (768px) - More room but still needs scroll with many vendors
 */
export const TabletWidth: Story = {
  args: {
    listings: Array(12).fill(null).map((_, i) => 
      createListing(`Vendor ${i + 1}`, 12 + i * 1.2)
    ),
    currencySymbol: '$',
  },
  render: (args) => (
    <div style={{ maxWidth: '768px', border: '2px dashed #ccc', padding: '10px' }}>
      <p style={{ fontSize: '10px', marginBottom: '5px', color: '#666' }}>
        📱 Tablet: 768px width | 12 vendors
      </p>
      <VendorCarousel {...args} />
    </div>
  ),
};

// ============================================
// COMPARISON VIEW
// ============================================

/**
 * Compare Scrolling Behavior Across Different Vendor Counts
 */
export const ScrollComparison = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '420px' }}>
      <div>
        <p style={{ fontSize: '12px', marginBottom: '5px', fontWeight: 'bold' }}>
          2 Vendors - No scroll needed
        </p>
        <VendorCarousel
          listings={[
            createListing('Vendor A', 19.95),
            createListing('Vendor B', 21.50),
          ]}
          currencySymbol="€"
        />
      </div>
      <div>
        <p style={{ fontSize: '12px', marginBottom: '5px', fontWeight: 'bold' }}>
          5 Vendors - Scroll on narrow screens
        </p>
        <VendorCarousel
          listings={Array(5).fill(null).map((_, i) => createListing(`Vendor ${i + 1}`, 18 + i))}
          currencySymbol="€"
        />
      </div>
      <div>
        <p style={{ fontSize: '12px', marginBottom: '5px', fontWeight: 'bold' }}>
          10 Vendors - Always requires scroll
        </p>
        <VendorCarousel
          listings={Array(10).fill(null).map((_, i) => createListing(`Vendor ${i + 1}`, 15 + i * 1.5))}
          currencySymbol="€"
        />
      </div>
    </div>
  ),
};
