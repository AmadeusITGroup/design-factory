import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    {
      name: 'styles-fixture',
      apply: 'serve',
      transformIndexHtml: {
        order: 'pre',
        handler(html, { originalUrl }) {
          const { searchParams } = new URL(originalUrl ?? '/', 'http://localhost');
          const setup = searchParams.get('setup') === 'split' ? 'split' : 'bundle';
          const theme = searchParams.get('theme') === 'dark' ? 'dark' : 'light';

          return html
            .replace('href="/bundle.css"', `href="/${setup}.css"`)
            .replace('data-df-theme="light"', `data-df-theme="${theme}"`);
        }
      }
    }
  ]
});
