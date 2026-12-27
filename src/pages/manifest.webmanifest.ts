import type { APIRoute } from 'astro';
import { UYGULAMA } from '../lib/kimlik';
import { yol } from '../lib/yol';

export const GET: APIRoute = () => {
  const belge = {
    name: `${UYGULAMA.ad} — ${UYGULAMA.altBaslik}`,
    short_name: UYGULAMA.ad,
    description: UYGULAMA.aciklama,
    lang: 'tr',
    start_url: yol(),
    scope: yol(),
    display: 'standalone',
    background_color: '#fbf8f3',
    theme_color: '#2f5d50',
    icons: [
      {
        src: yol('ikon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  };

  return new Response(JSON.stringify(belge, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
