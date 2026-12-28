/* global process */
import { createHash } from 'node:crypto';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages cannot send security headers, so the policy goes in a meta tag:
// the page runs only its own scripts, and only Google Maps may be framed in it.
// Built pages only, because the dev server relies on inline scripts.
function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
          ([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`,
        );
        const policy = [
          "default-src 'self'",
          `script-src 'self' ${inlineScripts.join(' ')}`,
          "img-src 'self' data:",
          'frame-src https://www.google.com',
          "object-src 'none'",
          "base-uri 'none'",
          "form-action 'none'",
        ].join('; ');
        return html.replace(
          '<meta charset="UTF-8" />',
          `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
        );
      },
    },
  };
}

// The deploy sets VITE_BASE=/ for silverleafresidency.in. The fallback is the
// path the site would have on github.io without the domain.
export default defineConfig({
  plugins: [react(), contentSecurityPolicy()],
  base: process.env.VITE_BASE || '/silver-leaf-residency/',
});
