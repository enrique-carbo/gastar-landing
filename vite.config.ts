import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;

        const preloads = Object.values(ctx.bundle)
          .filter(
            (output) =>
              output.type === 'asset' &&
              output.fileName.endsWith('.woff2') &&
              /(inter|jetbrains-mono)-latin-wght-normal/.test(output.fileName)
          )
          .map(
            (output) =>
              `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${output.fileName}" />`
          )
          .join('\n    ');

        return preloads ? html.replace('</head>', `    ${preloads}\n  </head>`) : html;
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts()],
});
