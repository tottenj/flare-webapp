import type { Preview } from '@storybook/nextjs-vite';
import type { Decorator } from '@storybook/react';
import '../src/app/globals.css';
import './fonts.css';

type Theme = 'light' | 'dark';

// Applies the theme to <html>, the way next-themes does in the app, so
// components that render outside the story (popovers, modals, toasts) match.
const withTheme: Decorator = (Story, context) => {
  const theme: Theme = context.globals.theme === 'dark' ? 'dark' : 'light';
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  return <Story />;
};

const withWrapper: Decorator = (Story) => (
  <div className="bg-background text-foreground flex min-h-screen w-full justify-center">
    <div className="w-full max-w-6xl px-6 py-10">
      <Story />
    </div>
  </div>
);

const preview: Preview = {
  decorators: [withWrapper, withTheme],
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  parameters: {
    nextjs: {
      appDirectory: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
