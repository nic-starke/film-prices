# Film Prices Demo - Developer Guide

## Project Overview

Film Prices Demo is a React + TypeScript + Vite application for comparing analog film prices across vendors and regions. The application demonstrates modern frontend development best practices with a focus on maintainability, testability, and component-driven development.

---

## Technology Stack

- **React 19.2.2** - UI framework
- **TypeScript 5.9.3** - Type safety with strict mode enabled
- **Vite 7.2.7** - Build tool and dev server
- **Storybook 10.1.7** - Component documentation and isolated development
- **CSS Modules** - Scoped styling to prevent class name collisions
- **Lucide React 0.560.0** - Icon library

---

## Architecture & Design Principles

### 1. **Component Colocation**

We follow the **colocation principle** where all files related to a component live together in the same directory:

```
src/components/FilmCard/
├── components/              # Private sub-components
│   ├── FilmBadge.tsx
│   ├── PriceDisplay.tsx
│   └── VendorCarousel.tsx
├── FilmCard.tsx            # Main component
├── FilmCard.module.css     # Component styles
├── FilmCard.stories.tsx    # Storybook stories
├── useFilmCard.ts          # Custom hook
└── index.ts                # Public exports only
```

**Benefits:**
- Easy to find all component-related code
- Clear ownership and responsibilities
- Simple to move or delete components
- Reduces cognitive load when working on features

### 2. **Private vs Shared Components**

Components are organized by their intended usage:

#### **Private Components** (`components/` subfolder)
Located inside their parent component folder, these are implementation details not meant to be used elsewhere.

```typescript
// ❌ DON'T: Import private components from outside
import FilmBadge from '@/components/FilmCard/components/FilmBadge';

// ✅ DO: Only FilmCard uses its private components internally
import FilmCard from '@/components/FilmCard';
```

**When to create a private component:**
- Sub-component is specific to one parent
- Breaking up a large component for readability
- Testing logic in isolation without exposing it publicly
- Component won't be reused by other features

#### **Shared Components** (top-level `components/` folder)
These are reusable across the application and exported via index files.

**When to create a shared component:**
- Used by 2+ different features
- Part of the design system (Button, Input, Modal)
- Generic utility components (ErrorBoundary, Loading)

### 3. **Separation of Concerns**

Each layer has a single, well-defined responsibility:

#### **Components (Presentation Layer)**
- "Dumb" components that focus on rendering UI
- Accept props and display data
- Minimal business logic
- Easy to test and visualize in Storybook

```typescript
// FilmCard.tsx - Orchestrates sub-components
export default function FilmCard({ film, region, mode }) {
  return (
    <div className={styles.card}>
      <FilmBadge type={film.type} iso={film.iso} />
      <PriceDisplay price={bestPrice} trend={trend} />
      <VendorCarousel listings={listings} />
    </div>
  );
}
```

#### **Custom Hooks (Data Logic Layer)**
- Handle data fetching, filtering, sorting
- Manage component state
- Isolate business logic from presentation
- Reusable across similar components

```typescript
// useFilmCard.ts - Data transformation logic
export function useFilmCard(film, region, activeFormat) {
  const filteredListings = useMemo(() => {
    return film.listings
      .filter(l => l.region === region)
      .sort((a, b) => a.price - b.price);
  }, [film, region]);
  
  return { bestListing, allListings, isOOS };
}
```

#### **Utility Functions (Pure Logic Layer)**
- Pure functions with no side effects
- Formatting, calculations, transformations
- Highly testable
- Can return JSX if needed (e.g., trend icons)

```typescript
// priceUtils.tsx - Pure utility functions
export function calculatePriceTrend(history: PricePoint[]) {
  // Pure logic - no state, no side effects
  return trend;
}

export function getTrendIcon(history: PricePoint[]) {
  // Can return JSX because file is .tsx
  return <MoveUp size={14} color="#ef4444" />;
}
```

### 4. **Path Aliases**

We use `@/` as an alias to `src/` for cleaner imports:

```typescript
// ❌ BAD: Relative imports get messy
import { Region } from '../../../types';
import { mockFilms } from '../../../utils/mockData';

// ✅ GOOD: Clean absolute imports
import { Region } from '@/types';
import { mockFilms } from '@/utils/mockData';
```

**Configuration:**
- `tsconfig.json` - TypeScript path resolution
- `vite.config.ts` - Build-time resolution
- `.storybook/main.ts` - Storybook resolution

### 5. **Type Safety**

TypeScript is configured with strict mode for maximum type safety:

```typescript
// ✅ All props fully typed
interface FilmCardProps {
  film: FilmProduct;
  region?: Region;        // Optional with default
  mode?: FilmCardMode;    // Union type
  onSelect?: (film: FilmProduct) => void;  // Optional callback
}

// ✅ Enums for constants
export enum Region {
  EU = 'EU',
  USA = 'USA',
  UK = 'UK',
}

// ✅ Discriminated unions for variants
export type FilmCardMode = 'browse' | 'compare';
```

---

## Project Structure

```
film-prices-demo/
├── src/
│   ├── components/          # React components
│   │   └── FilmCard/        # Example component with colocation
│   │       ├── components/  # Private sub-components
│   │       ├── FilmCard.tsx
│   │       ├── FilmCard.module.css
│   │       ├── FilmCard.stories.tsx
│   │       ├── useFilmCard.ts
│   │       └── index.ts
│   ├── hooks/               # Shared custom hooks
│   ├── services/            # API and external service integrations
│   ├── styles/              # Global styles and design tokens
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts         # Central type exports
│   └── utils/               # Shared utility functions
│       ├── mockData.ts      # Test/demo data
│       └── priceUtils.tsx   # Price calculation utilities
├── .storybook/              # Storybook configuration
│   ├── main.ts              # Storybook build config
│   └── preview.tsx          # Global decorators and styles
├── public/                  # Static assets
├── package.json
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
└── README.md
```

---

## Storybook Usage

Storybook is our component development and documentation environment. We use it to:
1. Build components in isolation
2. Document all component variations
3. Test edge cases and error states
4. Demonstrate responsive behavior
5. Serve as living documentation

### Running Storybook

```bash
npm run storybook
# Opens http://localhost:6006
```

### Story Organization

Stories are organized hierarchically to mirror the component structure:

```
Components/
├── FilmCard/                    # Main component stories
│   ├── Browse                   # Browse mode variations
│   ├── Selected                 # Selected state
│   ├── Compare                  # Compare mode
│   ├── OutOfStock              # Error states
│   ├── CompareManyVendors      # Scrolling demos
│   ├── FilmBadge/              # Sub-component stories
│   │   ├── BlackAndWhite
│   │   ├── ColorNegative
│   │   └── AllVariations
│   ├── PriceDisplay/           # Sub-component stories
│   │   ├── TrendUp
│   │   ├── TrendDown
│   │   └── AllTrends
│   └── VendorCarousel/         # Sub-component stories
│       ├── ThreeVendors
│       ├── ManyVendors
│       └── ScrollComparison
```

### Story File Structure

Every component should have a `.stories.tsx` file following this pattern:

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import ComponentName from './ComponentName';

// 1. Meta configuration
const meta = {
  title: 'Components/ComponentName',  // Hierarchy in sidebar
  component: ComponentName,
  parameters: {
    layout: 'centered',  // or 'padded', 'fullscreen'
    docs: {
      description: {
        component: 'Brief description of what this component does.',
      },
    },
  },
  tags: ['autodocs'],  // Auto-generates documentation
  argTypes: {
    // Control panel configuration
    prop1: {
      control: 'text',
      description: 'What this prop does',
    },
    prop2: {
      control: 'boolean',
      description: 'Toggle behavior',
    },
  },
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Story variations
export const Default: Story = {
  args: {
    prop1: 'value',
    prop2: true,
  },
};

export const EdgeCase: Story = {
  args: {
    prop1: '',  // Empty state
    prop2: false,
  },
};

// 3. Custom render for complex layouts
export const Comparison = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px' }}>
      <ComponentName prop1="A" />
      <ComponentName prop1="B" />
    </div>
  ),
};
```

### Global Toolbar Controls (Context-like State)

Some props represent environment/context rather than component-specific configuration. We use **global toolbar controls** for these:

```typescript
// .storybook/preview.tsx
export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Global theme for components',
    defaultValue: 'light',
    toolbar: {
      icon: 'circlehollow',
      items: ['light', 'dark'],
      showName: true,
    },
  },
  region: {
    name: 'Region',
    description: 'Geographic region for pricing',
    defaultValue: 'EU',
    toolbar: {
      icon: 'globe',
      items: ['EU', 'USA', 'UK'],
      showName: true,
    },
  },
};
```

**Auto-inject decorator** injects global values into component props:

```typescript
export const decorators = [
  (Story, context) => {
    const globalRegion = context.globals.region || 'EU';
    
    // Only inject if component accepts the prop and it's not explicitly set
    const shouldInject = context.argTypes?.region !== undefined;
    const enhancedArgs = shouldInject && !context.args.region 
      ? { ...context.args, region: globalRegion }
      : context.args;
    
    return <Story args={enhancedArgs} />;
  },
];
```

**Documentation conventions:**
- 💡 = Prop controlled by global toolbar
- ⚠️ = Explicit override for specific test case

```typescript
/**
 * Browse Mode - Default view
 * 
 * 💡 Region is controlled by the toolbar. Try switching EU → USA → UK!
 */
export const Browse: Story = {
  args: {
    film: mockFilms[0],
    mode: 'browse',
    // NO region prop - uses toolbar value
  },
};

/**
 * Out of Stock - Edge case testing
 * 
 * ⚠️ Explicitly set to Region.EU to test Velvia 50 out-of-stock state
 */
export const OutOfStock: Story = {
  args: {
    film: mockFilms[2],
    region: Region.EU,  // Explicit override
  },
};
```

### Story Types

#### **1. Structural Variations** (Different modes/layouts)
```typescript
export const BrowseMode: Story = { args: { mode: 'browse' } };
export const CompareMode: Story = { args: { mode: 'compare' } };
```

#### **2. State Variations** (Selected, disabled, loading)
```typescript
export const Selected: Story = { args: { isSelected: true } };
export const OutOfStock: Story = { args: { availability: 'Out of Stock' } };
```

#### **3. Data Variations** (Different content)
```typescript
export const HighISO: Story = { args: { iso: 3200 } };
export const LowISO: Story = { args: { iso: 50 } };
```

#### **4. Interactive Demonstrations** (User flows)
```typescript
export const CompareManyVendors: Story = {
  args: {
    film: {
      ...mockFilms[0],
      listings: Array(15).fill(mockFilms[0].listings[0]).map((l, i) => ({
        ...l,
        vendor_name: `Vendor ${i + 1}`,
      })),
    },
  },
  render: (args) => (
    <div style={{ maxWidth: '300px' }}>
      <p>📏 Container: 300px width | Scroll to see all vendors →</p>
      <FilmCard {...args} />
    </div>
  ),
};
```

#### **5. Matrix/Comparison Views** (All variations together)
```typescript
export const AllVariations = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
      {mockFilms.map(film => (
        <FilmCard key={film.id} film={film} />
      ))}
    </div>
  ),
};
```

### Best Practices for Stories

✅ **DO:**
- Create stories for every meaningful variation
- Test edge cases (empty states, missing data, errors)
- Use descriptive names: `OutOfStock` not `Story3`
- Add JSDoc comments explaining the story's purpose
- Use constrained containers to prove responsive behavior
- Include `data-testid` attributes for interaction testing

❌ **DON'T:**
- Create stories for every possible prop combination
- Use real API calls (use mock data)
- Make stories dependent on each other
- Forget to document unusual/complex stories

---

## Development Workflow

### 1. **Component Development**

Start with Storybook for isolated component development:

```bash
# Terminal 1: Run Storybook
npm run storybook

# Terminal 2: Make changes
# File saves trigger hot-reload in Storybook
```

**Workflow:**
1. Create component file (`.tsx`)
2. Create styles file (`.module.css`)
3. Create stories file (`.stories.tsx`)
4. Develop in Storybook, seeing changes in real-time
5. Add custom hook if data logic gets complex
6. Extract sub-components when file exceeds ~150 lines
7. Integrate into main application

### 2. **Adding a New Component**

```bash
# Example: Adding a new FilterPanel component
src/components/FilterPanel/
├── components/           # Create when needed
│   ├── FilterButton.tsx  # Private sub-component
│   └── FilterTag.tsx
├── FilterPanel.tsx       # Main component
├── FilterPanel.module.css
├── FilterPanel.stories.tsx
├── useFilterPanel.ts     # Optional: if complex logic
└── index.ts             # Export only FilterPanel
```

**index.ts pattern:**
```typescript
/**
 * FilterPanel Module
 * 
 * Exports only the main component.
 * Private sub-components are internal implementation details.
 */
export { default } from './FilterPanel';
export { default as FilterPanel } from './FilterPanel';
```

### 3. **Code Style Guidelines**

#### **Component Structure:**
```typescript
// 1. Type imports first
import type { FilmProduct } from '@/types';

// 2. Value imports
import { Region } from '@/types';
import { useFilmCard } from './useFilmCard';
import styles from './FilmCard.module.css';

// 3. Props interface
interface FilmCardProps {
  film: FilmProduct;
  region?: Region;
}

// 4. Component
export default function FilmCard({ film, region = Region.EU }: FilmCardProps) {
  // 4a. Custom hooks
  const { bestListing, isOOS } = useFilmCard(film, region);
  
  // 4b. Derived state
  const currencySymbol = REGION_SETTINGS[region].symbol;
  
  // 4c. Event handlers
  const handleClick = () => { /* ... */ };
  
  // 4d. Render
  return (
    <div className={styles.card}>
      {/* ... */}
    </div>
  );
}
```

#### **Naming Conventions:**
- **Components:** PascalCase (`FilmCard`, `PriceDisplay`)
- **Files:** Match component name (`FilmCard.tsx`)
- **Hooks:** camelCase with `use` prefix (`useFilmCard`)
- **Utilities:** camelCase (`calculatePriceTrend`)
- **Constants:** SCREAMING_SNAKE_CASE (`REGION_SETTINGS`)
- **CSS Modules:** camelCase in JS, kebab-case in CSS

#### **File Extensions:**
- `.tsx` - React components or utils that return JSX
- `.ts` - Pure TypeScript (types, utilities, hooks)
- `.module.css` - CSS Modules (scoped styles)
- `.css` - Global styles (rare, use sparingly)

### 4. **Testing Strategy**

While we don't have tests set up yet, the architecture supports easy testing:

```typescript
// Unit test a utility
import { calculatePriceTrend } from '@/utils/priceUtils';

test('calculates upward trend correctly', () => {
  const history = [
    { amount: 10 },
    { amount: 15 },
    { amount: 20 },
  ];
  expect(calculatePriceTrend(history)).toBe('up');
});

// Test a hook
import { renderHook } from '@testing-library/react';
import { useFilmCard } from './useFilmCard';

test('filters listings by region', () => {
  const { result } = renderHook(() => 
    useFilmCard(mockFilm, Region.EU, '35mm')
  );
  expect(result.current.allListings).toHaveLength(3);
});

// Visual regression testing via Storybook
// Chromatic or Percy can automatically screenshot all stories
```

---

## CSS & Styling

### CSS Modules

Every component has its own scoped stylesheet:

```css
/* FilmCard.module.css */
.card {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: 8px;
}

.selected {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px var(--primary-color-alpha);
}
```

```typescript
// FilmCard.tsx
import styles from './FilmCard.module.css';

<div className={styles.card}>  {/* Becomes .FilmCard_card_abc123 */}
  <div className={styles.selected}>  {/* Scoped, no conflicts */}
```

**Benefits:**
- No class name collisions
- Easy to find styles (same folder as component)
- Dead code elimination (unused styles removed)
- Type-safe with TypeScript

### Design Tokens

Global CSS variables defined in `src/styles/globals.css`:

```css
:root {
  /* Colors */
  --bg-app: #ffffff;
  --bg-surface: #f9fafb;
  --text-main: #1a1a1a;
  --border-color: #e5e7eb;
  
  /* Film type colors */
  --film-bw: #6b7280;
  --film-color-neg: #f97316;
  --film-color-pos: #eab308;
}

[data-theme='dark'] {
  --bg-app: #161618;
  --bg-surface: #1f1f23;
  --text-main: #e5e5e5;
  --border-color: #333338;
}
```

**Usage in components:**
```css
.card {
  background: var(--bg-surface);  /* Theme-aware */
  color: var(--text-main);
}
```

---

## Key Patterns & Examples

### Pattern 1: Optional Props with Defaults

```typescript
interface Props {
  region?: Region;  // Optional
}

function Component({ region = Region.EU }: Props) {
  // region is guaranteed to have a value
}
```

### Pattern 2: Conditional Class Names

```typescript
const cardClasses = [
  styles.card,
  isSelected && styles.selected,
  isOOS && styles.oos,
]
  .filter(Boolean)  // Remove falsy values
  .join(' ');

<div className={cardClasses}>
```

### Pattern 3: Derived State with useMemo

```typescript
const sortedListings = useMemo(() => {
  return film.listings
    .filter(l => l.region === region)
    .sort((a, b) => a.price.amount - b.price.amount);
}, [film.listings, region]);
```

### Pattern 4: Discriminated Unions

```typescript
type Film = 
  | { type: 'B&W Negative'; contrast: 'low' | 'high' }
  | { type: 'Color Negative'; saturation: number }
  | { type: 'Slide'; warmth: number };

function getFilmClass(film: Film) {
  switch (film.type) {
    case 'B&W Negative':
      return film.contrast;  // TypeScript knows this exists
    case 'Color Negative':
      return film.saturation;  // TypeScript knows this exists
    case 'Slide':
      return film.warmth;  // TypeScript knows this exists
  }
}
```

---

## Common Tasks

### Adding a New Film Type

1. Update `types/index.ts`:
```typescript
export type FilmType = 
  | 'B&W Negative'
  | 'Color Negative'
  | 'Slide'
  | 'Motion Picture'
  | 'New Type';  // Add here
```

2. Update `FilmBadge.tsx`:
```typescript
const getTypeClass = (type: string): string => {
  if (type === 'New Type') return 'new-type';
  // ...
};
```

3. Update `FilmCard.module.css`:
```css
.bgNewType {
  background: linear-gradient(135deg, #color1, #color2);
}
```

4. Add story to `FilmBadge.stories.tsx`:
```typescript
export const NewType: Story = {
  args: { type: 'New Type', iso: 400 },
};
```

### Adding a New Region

1. Update enum in `types/index.ts`:
```typescript
export enum Region {
  EU = 'EU',
  USA = 'USA',
  UK = 'UK',
  JP = 'JP',  // Add here
}
```

2. Update settings:
```typescript
export const REGION_SETTINGS = {
  // ...
  JP: { symbol: '¥', label: 'Japan' },
};
```

3. Update Storybook global in `.storybook/preview.tsx`:
```typescript
region: {
  items: ['EU', 'USA', 'UK', 'JP'],  // Add here
},
```

### Debugging Tips

**Storybook not showing changes:**
```bash
# Kill and restart Storybook
lsof -ti:6006 | xargs kill -9
npm run storybook
```

**TypeScript errors:**
```bash
# Check compilation errors
npm run build
```

**Path alias not working:**
- Check `tsconfig.json` has correct `paths` config
- Check `vite.config.ts` has `resolve.alias` config
- Restart VS Code/editor to reload TypeScript server

---

## Resources

- **React Docs:** https://react.dev
- **TypeScript Handbook:** https://www.typescriptlang.org/docs/
- **Vite Guide:** https://vitejs.dev/guide/
- **Storybook Docs:** https://storybook.js.org/docs
- **CSS Modules:** https://github.com/css-modules/css-modules

---

## Getting Started Checklist

For new developers joining the project:

- [ ] Clone repository
- [ ] Run `npm install`
- [ ] Run `npm run storybook` - explore existing components
- [ ] Read through `src/components/FilmCard/` - our most complete example
- [ ] Review `FilmCard.stories.tsx` - see story patterns
- [ ] Check `.storybook/preview.tsx` - understand global controls
- [ ] Review `src/types/index.ts` - understand data models
- [ ] Try modifying a story - see hot reload in action
- [ ] Create a new story for an existing component
- [ ] Extract a sub-component from FilmCard (practice refactoring)

**Questions?** Review this guide or ask the team. Happy coding! 🚀
