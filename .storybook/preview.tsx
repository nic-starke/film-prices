import type { Preview } from '@storybook/react-vite';
import React from 'react';
import '../src/styles/index.css';

const preview: Preview = {
  // Global Toolbar Controls
  globalTypes: {
    theme: {
      description: 'Global Theme',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
    region: {
      description: 'Global Region',
      defaultValue: 'EU',
      toolbar: {
        title: 'Region',
        icon: 'globe',
        items: ['EU', 'USA', 'UK'],
      },
    },
  },

  // Decorators to apply global settings
  decorators: [
    (Story, context) => {
      // Apply theme to document root
      const theme = context.globals.theme || 'light';
      React.useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
      }, [theme]);

      // Auto-inject global region into component props
      // This makes the toolbar the source of truth for region
      const globalRegion = context.globals.region || 'EU';
      
      // Only inject if component accepts 'region' prop and it's not explicitly overridden
      const shouldInjectRegion = 
        context.component?.displayName !== undefined || 
        context.argTypes?.region !== undefined;

      const enhancedArgs = shouldInjectRegion && !context.args.region
        ? { ...context.args, region: globalRegion }
        : context.args;

      return (
        <div style={{ padding: '20px' }}>
          {/* Optional: Show active globals for debugging */}
          {context.viewMode === 'story' && (
            <div style={{ 
              fontSize: '11px', 
              color: '#666', 
              marginBottom: '12px',
              fontFamily: 'system-ui, sans-serif',
            }}>
              <span style={{ marginRight: '12px' }}>
                🌍 Region: <strong>{globalRegion}</strong>
              </span>
              <span>
                {theme === 'dark' ? '🌙' : '☀️'} Theme: <strong>{theme}</strong>
              </span>
            </div>
          )}
          <Story args={enhancedArgs} />
        </div>
      );
    },
  ],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#161618' },
      ],
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;