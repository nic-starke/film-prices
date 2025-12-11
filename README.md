# Film Prices Demo

A React + TypeScript application for comparing analog film prices across vendors and regions, built with modern best practices and component-driven development.

## 📖 Documentation

**New to the project?** Start here:
- **[Developer Guide](./DEVELOPER_GUIDE.md)** - Complete architecture overview, best practices, and Storybook usage

## 🚀 Tech Stack

- **React 19** - UI library
- **TypeScript 5.9** - Type-safe JavaScript with strict mode
- **Vite 7.2** - Fast build tool and dev server
- **Storybook 10.1** - Component development and documentation
- **CSS Modules** - Scoped styling

## 📁 Project Structure

```
film-prices-demo/
├── src/
│   ├── components/      # React components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API services and external integrations
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript type definitions
│   ├── styles/          # Global styles and CSS variables
│   ├── App.tsx          # Root application component
│   └── main.tsx         # Application entry point
├── .storybook/          # Storybook configuration
├── _archive/            # Original application (preserved)
└── index.html           # HTML entry point
```

## 🛠️ Development

### Prerequisites

- Node.js 18+ and npm

### Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

3. **Start Storybook**
   ```bash
   npm run storybook
   ```
   Open [http://localhost:6006](http://localhost:6006)

### Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run storybook` - Start Storybook dev server (recommended for development)
- `npm run build-storybook` - Build Storybook for deployment
- `npm run test` - Run tests with Vitest

## 📚 Key Concepts

### Component Architecture

We follow **colocation** and **separation of concerns**:

```
src/components/FilmCard/
├── components/          # Private sub-components (FilmBadge, PriceDisplay, etc.)
├── FilmCard.tsx        # Main "dumb" component (presentation only)
├── FilmCard.module.css # Scoped styles
├── FilmCard.stories.tsx # Storybook documentation
├── useFilmCard.ts      # Custom hook (data logic)
└── index.ts            # Public exports only
```

**Learn more:** See [Developer Guide](./DEVELOPER_GUIDE.md) for detailed architecture explanation.

### Storybook Workflow

We develop components in **isolation** using Storybook:

1. Run `npm run storybook`
2. Navigate to your component in the sidebar
3. See all variations and states documented
4. Test responsive behavior and edge cases
5. Use global toolbar for theme/region switching

**37+ stories** demonstrate FilmCard and its sub-components.

**Learn more:** See [Developer Guide - Storybook Usage](./DEVELOPER_GUIDE.md#storybook-usage)

## 🎨 Styling

This project uses CSS with CSS variables for theming. Global styles and design tokens are defined in `src/styles/index.css`.

### CSS Variables

The project includes predefined CSS variables for:
- Colors (light/dark mode support)
- Spacing
- Typography
- Border radius
- Transitions

### Dark Mode

Dark mode is automatically applied based on system preferences using `prefers-color-scheme`.

## 📝 Component Development

Components should be created in `src/components/` with the following structure:

```
ComponentName/
├── ComponentName.tsx
├── ComponentName.stories.tsx
├── ComponentName.test.tsx (optional)
└── index.ts
```

## 🧪 Testing

- **Unit Tests**: Vitest
- **Component Tests**: Storybook with addon-vitest
- **Browser Tests**: Playwright

## 📦 Building

```bash
npm run build
```

Output will be in the `dist/` directory.

## 🌐 Deployment

The application can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## 📄 License

ISC

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
