import { defineConfig } from 'vite';
import { posix } from 'node:path';

export default defineConfig({
  plugins: [
    {
      name: 'component-css-imports',
      apply: 'build',
      enforce: 'post',
      generateBundle(_options, bundle) {
        // Keep CSS as static imports so the consuming app can bundle it for both SSR and the browser.
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== 'chunk') continue;
          const imports = [...(chunk.viteMetadata?.importedCss ?? [])].map((file) => {
            const relative = posix.relative(posix.dirname(chunk.fileName), file);
            return `import ${JSON.stringify(`./${relative}`)};`;
          });
          if (imports.length) chunk.code = `${imports.join('\n')}\n${chunk.code}`;
        }
      }
    }
  ],
  build: {
    cssCodeSplit: true,
    lib: {
      entry: {
        index: 'src/index.ts',
        icon: 'src/icon/index.ts',
        button: 'src/button/index.ts',
        buttongroup: 'src/buttongroup/index.ts',
        dropdown: 'src/dropdown/index.ts',
        separator: 'src/separator/index.ts',
        alert: 'src/alert/index.ts',
        accordion: 'src/accordion/index.ts',
        badge: 'src/badge/index.ts',
        breadcrumb: 'src/breadcrumb/index.ts',
        card: 'src/card/index.ts',
        tag: 'src/tag/index.ts',
        'form-field': 'src/form-field/index.ts',
        input: 'src/input/index.ts',
        toggle: 'src/toggle/index.ts',
        checkbox: 'src/checkbox/index.ts',
        rating: 'src/rating/index.ts',
        radio: 'src/radio/index.ts',
        tooltip: 'src/tooltip/index.ts',
        'tooltip/overflow': 'src/tooltip/overflow/index.ts'
      },
      formats: ['es'],
      fileName: (_format, entry) => `${entry}.js`
    },
    rolldownOptions: {
      external: (id) =>
        id === 'clsx' ||
        id === '@design-factory/core' ||
        id.startsWith('@design-factory/core/') ||
        id === 'react-dom' ||
        id === 'react' ||
        id.startsWith('react/'),
      output: {
        assetFileNames: (asset) => (asset.names.includes('overflow.css') ? 'tooltip/overflow.css' : '[name][extname]')
      }
    }
  }
});
