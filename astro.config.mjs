// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.ellismay.com',
  trailingSlash: 'ignore',
  markdown: {
    // Mermaid diagram blocks are left as plain text and drawn in the browser
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
  },
});
