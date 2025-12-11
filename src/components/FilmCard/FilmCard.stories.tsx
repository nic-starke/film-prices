import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import FilmCard from './FilmCard';
import { mockFilms } from '@/utils/mockData';
import { Region, REGION_SETTINGS } from '@/types';

const meta = {
  title: 'Components/FilmCard',
  component: FilmCard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'radio',
      options: ['browse', 'compare'],
      description: 'Display mode: browse shows single price, compare shows vendor carousel',
    },
    region: {
      control: 'radio',
      options: ['EU', 'USA', 'UK'],
      description: '⚠️ Region is auto-injected from toolbar. Only override for specific test cases.',
    },
    activeFormat: {
      control: 'text',
      description: 'Film format filter (e.g., "35mm")',
    },
    isSelected: {
      control: 'boolean',
      description: 'Whether the card is selected (browse mode)',
    },
    isHighlighted: {
      control: 'boolean',
      description: 'Whether the card is highlighted (compare mode)',
    },
    highlightColor: {
      control: 'color',
      description: 'Custom highlight/border color for selection',
    },
  },
} satisfies Meta<typeof FilmCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================
// BROWSE MODE - Primary structural variation
// ============================================

/**
 * Browse mode shows single best price with trend indicator.
 * This is the default card view for browsing films.
 * 
 * 💡 Region is controlled by the toolbar - try switching between EU/USA/UK!
 */
export const Browse: Story = {
  args: {
    film: mockFilms[0]!, // Kodak Portra 400
    mode: 'browse',
    activeFormat: '35mm',
    isSelected: false,
    regionSettings: REGION_SETTINGS,
  },
};

/**
 * Selected state with custom highlight color.
 * Use Controls panel to test different colors dynamically.
 * 
 * 💡 Region is controlled by the toolbar.
 */
export const Selected: Story = {
  args: {
    film: mockFilms[0]!,
    mode: 'browse',
    activeFormat: '35mm',
    isSelected: true,
    highlightColor: '#ea580c', // Orange highlight (default selection color)
    regionSettings: REGION_SETTINGS,
  },
};

/**
 * Out of Stock state - important layout variation.
 * Shows dimmed content with zebra stripe overlay.
 * 
 * ⚠️ Explicitly set to EU to test Velvia OOS state.
 */
export const OutOfStock: Story = {
  args: {
    film: mockFilms[2]!, // Velvia is OOS in EU
    region: Region.EU, // Override: This film is specifically OOS in EU
    mode: 'browse',
    activeFormat: '35mm',
    regionSettings: REGION_SETTINGS,
  },
};

/**
 * Unavailable Format state - no listings for region/format combo.
 * Shows centered "Format not available" message.
 * 
 * ⚠️ Explicitly set to USA to test unavailable state (Cinestill is EU only).
 */
export const UnavailableFormat: Story = {
  args: {
    film: mockFilms[3]!, // Cinestill only available in EU
    region: Region.USA, // Override: Test unavailable state
    mode: 'browse',
    activeFormat: '35mm',
    regionSettings: REGION_SETTINGS,
  },
};

// ============================================
// COMPARE MODE - Shows vendor carousel
// ============================================

/**
 * Compare mode displays horizontal vendor carousel with all prices.
 * Used on comparison page to see price differences across vendors.
 * 
 * 💡 Region is controlled by the toolbar - see how vendor prices change!
 */
export const Compare: Story = {
  args: {
    film: mockFilms[0]!, // Kodak Portra 400 (5 vendors)
    mode: 'compare',
    activeFormat: '35mm',
    isHighlighted: false,
    regionSettings: REGION_SETTINGS,
  },
};

/**
 * Highlighted state in compare mode.
 * Use Controls to test different highlight colors.
 * 
 * 💡 Region is controlled by the toolbar.
 */
export const Highlighted: Story = {
  args: {
    film: mockFilms[1]!, // Ilford HP5 with 3 vendors
    mode: 'compare',
    activeFormat: '35mm',
    isHighlighted: true,
    highlightColor: '#ea580c',
    regionSettings: REGION_SETTINGS,
  },
};

// ============================================
// MATRIX TESTING - Visual Regression
// ============================================

/**
 * Matrix view showing all key variations at once.
 * Useful for visual regression testing and design consistency checks.
 * Tests: Browse/Compare modes, Selected/Highlighted states, Different film types.
 * 
 * 💡 All cards respect the global region toolbar! Switch it to see updates.
 */
export const AllVariants = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(2, 1fr)', maxWidth: '900px' }}>
      {/* Browse: Default */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '12px', color: '#666' }}>Browse: Default</h4>
        <FilmCard
          film={mockFilms[0]!}
          mode="browse"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      </div>

      {/* Browse: Selected */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '12px', color: '#666' }}>Browse: Selected</h4>
        <FilmCard
          film={mockFilms[0]!}
          mode="browse"
          activeFormat="35mm"
          isSelected={true}
          highlightColor="#ea580c"
          regionSettings={REGION_SETTINGS}
        />
      </div>

      {/* Browse: Out of Stock */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '12px', color: '#666' }}>Browse: OOS (EU only)</h4>
        <FilmCard
          film={mockFilms[2]!}
          region={Region.EU} // Explicit: Velvia OOS in EU
          mode="browse"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      </div>

      {/* Browse: Unavailable */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '12px', color: '#666' }}>Browse: Unavailable (USA only)</h4>
        <FilmCard
          film={mockFilms[3]!}
          region={Region.USA} // Explicit: Cinestill not in USA
          mode="browse"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      </div>

      {/* Compare: Default */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '12px', color: '#666' }}>Compare: Default</h4>
        <FilmCard
          film={mockFilms[0]!}
          mode="compare"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      </div>

      {/* Compare: Highlighted */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '12px', color: '#666' }}>Compare: Highlighted</h4>
        <FilmCard
          film={mockFilms[1]!}
          mode="compare"
          activeFormat="35mm"
          isHighlighted={true}
          highlightColor="#3b82f6"
          regionSettings={REGION_SETTINGS}
        />
      </div>

      {/* B&W Film */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '12px', color: '#666' }}>Film Type: B&W</h4>
        <FilmCard
          film={mockFilms[1]!}
          mode="browse"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      </div>

      {/* Slide Film */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '12px', color: '#666' }}>Film Type: Slide</h4>
        <FilmCard
          film={mockFilms[2]!}
          region={Region.USA} // Explicit: Show USA price
          mode="browse"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      </div>
    </div>
  ),
};

// ============================================
// INTERACTIVE EXAMPLES
// ============================================

/**
 * Interactive selection example.
 * Click cards to toggle selection state.
 * 
 * 💡 Region is controlled by the toolbar - try switching to see different prices!
 */
export const InteractiveSelection = {
  render: function InteractiveStory() {
    const [selected, setSelected] = React.useState<string | null>(null);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '420px' }}>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
          💡 Click cards to select/deselect. Try switching regions in the toolbar!
        </p>
        {mockFilms.map((film) => (
          <FilmCard
            key={film.id}
            film={film}
            mode="browse"
            activeFormat="35mm"
            isSelected={selected === film.id}
            highlightColor="#ea580c"
            onSelect={(f) => setSelected(f.id === selected ? null : f.id)}
            regionSettings={REGION_SETTINGS}
          />
        ))}
      </div>
    );
  },
};

/**
 * Full list in browse mode - typical page layout.
 * 
 * 💡 Region is controlled by the toolbar. Perfect for testing currency display!
 */
export const BrowseList = {
  args: {
    region: "EU",
    mode: "compare"
  },
  render:() => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '420px' }}>
      {mockFilms.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          mode="browse"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      ))}
    </div>
  )
};

/**
 * Full list in compare mode - vendor comparison view.
 * 
 * 💡 Region is controlled by the toolbar. See how vendor counts change per region!
 */
export const CompareList = {
  args: {
    mode: "browse"
  },
  render:() => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '420px' }}>
      {mockFilms.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          mode="compare"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      ))}
    </div>
  )
};

// ============================================
// SCROLLING DEMONSTRATION STORIES
// ============================================

/**
 * Compare Mode with Many Vendors - Visual Scrolling Test
 * 
 * This story demonstrates the horizontal scrolling carousel with 15 vendors.
 * The container is constrained to 300px to ensure the scrollbar is visible.
 * 
 * 💡 Region is controlled by the toolbar.
 */
export const CompareManyVendors: Story = {
  args: {
    film: (() => {
      const baseFilm = mockFilms[0]!;
      const baseListing = baseFilm.listings[0]!;
      return {
        ...baseFilm,
        listings: Array(15).fill(baseListing).map((listing, i) => ({
          ...listing,
          vendor_name: `Vendor ${i + 1}`,
          price: { ...listing.price, amount: 10 + i * 0.5 },
        })),
      };
    })(),
    mode: 'compare' as const,
    activeFormat: '35mm',
    regionSettings: REGION_SETTINGS,
  },
  render: (args) => (
    <div style={{ maxWidth: '300px', border: '2px dashed #ccc', padding: '10px' }}>
      <p style={{ fontSize: '10px', marginBottom: '5px', color: '#666' }}>
        📏 Container: 300px width | 15 vendors → Scroll required
      </p>
      <FilmCard {...args} />
    </div>
  ),
};

/**
 * Compare Mode - Mobile Viewport Scrolling
 * 
 * Demonstrates scrolling behavior on mobile-sized viewport.
 * Uses actual film data with multiple vendors.
 * 
 * 💡 Region is controlled by the toolbar. Switch to USA to see different vendor counts!
 */
export const CompareMobileScroll: Story = {
  args: {
    film: mockFilms[0]!, // Portra 400 - has multiple vendors in all regions
    mode: 'compare' as const,
    activeFormat: '35mm',
    regionSettings: REGION_SETTINGS,
  },
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
  },
  render: (args) => (
    <div style={{ maxWidth: '375px', border: '2px dashed #ccc', padding: '10px' }}>
      <p style={{ fontSize: '10px', marginBottom: '5px', color: '#666' }}>
        📱 Mobile viewport (375px) - Scroll to see all vendors
      </p>
      <FilmCard {...args} />
    </div>
  ),
};

/**
 * Compare List with Overflow - Full Page Context
 * 
 * Shows multiple cards in compare mode with scrollable carousels.
 * This demonstrates the real-world usage where users can scroll each card independently.
 * 
 * 💡 Region is controlled by the toolbar. Try switching regions to see vendor availability change!
 */
export const CompareListOverflow = {
  args: {
    film: mockFilms[0]!,
    mode: 'compare' as const,
    activeFormat: '35mm',
    regionSettings: REGION_SETTINGS,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '420px' }}>
      <p style={{ fontSize: '12px', marginBottom: '5px', color: '#666' }}>
        Each card has an independently scrollable vendor carousel 👇
      </p>
      {mockFilms.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          mode="compare"
          activeFormat="35mm"
          regionSettings={REGION_SETTINGS}
        />
      ))}
    </div>
  ),
};


