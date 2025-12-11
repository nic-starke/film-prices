import type { Meta, StoryObj } from '@storybook/react';
import FilmBadge from './FilmBadge';

const meta = {
  title: 'Components/FilmCard/FilmBadge',
  component: FilmBadge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Private sub-component that displays the film type badge and ISO rating. Handles type classification (B&W, Color Neg/Pos, Special) and formatting.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['B&W Negative', 'Color Negative', 'Slide', 'Motion Picture', 'Other'],
      description: 'Film type - determines badge color and label',
    },
    iso: {
      control: 'text',
      description: 'ISO rating or speed (e.g., 400, 800, "100/21°")',
    },
  },
} satisfies Meta<typeof FilmBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================
// FILM TYPE VARIATIONS
// ============================================

/**
 * B&W Negative - Gray badge
 */
export const BlackAndWhite: Story = {
  args: {
    type: 'B&W Negative',
    iso: "1000",
  },
};

/**
 * Color Negative - Orange/warm badge
 */
export const ColorNegative: Story = {
  args: {
    type: 'Color Negative',
    iso: 400,
  },
};

/**
 * Slide Film (Color Positive) - Yellow badge
 */
export const Slide: Story = {
  args: {
    type: 'Slide',
    iso: 50,
  },
};

/**
 * Motion Picture Film - Special badge
 */
export const MotionPicture: Story = {
  args: {
    type: 'Motion Picture',
    iso: '800T',
  },
};

/**
 * Other/Special Film - Special badge
 */
export const Special: Story = {
  args: {
    type: 'Other',
    iso: 3200,
  },
};

// ============================================
// ISO VARIATIONS
// ============================================

/**
 * Low Speed Film (ISO 50-100)
 */
export const LowISO: Story = {
  args: {
    type: 'Slide',
    iso: 50,
  },
};

/**
 * Medium Speed Film (ISO 200-400)
 */
export const MediumISO: Story = {
  args: {
    type: 'Color Negative',
    iso: 400,
  },
};

/**
 * High Speed Film (ISO 800-3200)
 */
export const HighISO: Story = {
  args: {
    type: 'B&W Negative',
    iso: 3200,
  },
};

/**
 * Complex ISO notation (DIN format)
 */
export const ComplexISO: Story = {
  args: {
    type: 'Color Negative',
    iso: '100/21°',
  },
};

/**
 * Missing ISO data
 */
export const MissingISO: Story = {
  args: {
    type: 'B&W Negative',
    iso: '-',
  },
};

// ============================================
// ALL VARIATIONS MATRIX
// ============================================

/**
 * Complete matrix showing all film types with different ISO values
 */
export const AllVariations = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold' }}>B&W Negative</p>
          <FilmBadge type="B&W Negative" iso={400} />
        </div>
        <div>
          <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold' }}>Color Negative</p>
          <FilmBadge type="Color Negative" iso={200} />
        </div>
        <div>
          <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold' }}>Slide (Color Pos)</p>
          <FilmBadge type="Slide" iso={50} />
        </div>
        <div>
          <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold' }}>Motion Picture</p>
          <FilmBadge type="Motion Picture" iso="500T" />
        </div>
        <div>
          <p style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold' }}>Other/Special</p>
          <FilmBadge type="Other" iso={3200} />
        </div>
      </div>
    </div>
  ),
};
