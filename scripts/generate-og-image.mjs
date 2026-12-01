/**
 * Genera public/images/og-default.png (1200×630), la imagen por defecto para redes sociales.
 * Uso: pnpm run og:generate
 *
 * El diseño se define aquí como SVG con los tokens Cyber-Aqua; sharp lo rasteriza.
 * Las fuentes del SVG usan las del sistema, por eso se declaran alternativas genéricas.
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const output = fileURLToPath(new URL('../public/images/og-default.png', import.meta.url));

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow1" cx="85%" cy="0%" r="70%">
      <stop offset="0%" stop-color="#00D4FF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#00D4FF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0%" cy="100%" r="60%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#00D4FF"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#94A3B8" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="#060B14"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>

  <!-- Logo: gota con </> -->
  <g transform="translate(96 96) scale(3)">
    <path d="M16 2.5c5.6 6.6 10 12 10 17.2A10 10 0 0 1 6 19.7C6 14.5 10.4 9.1 16 2.5Z"
      fill="#00D4FF" fill-opacity="0.14" stroke="#00D4FF" stroke-width="1.75" stroke-linejoin="round"/>
    <path d="m13.5 16.5-2.5 3 2.5 3M18.5 16.5l2.5 3-2.5 3"
      fill="none" stroke="#00D4FF" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="210" y="160" font-family="Space Grotesk, Segoe UI, Helvetica, Arial, sans-serif" font-size="48" font-weight="700" fill="#F1F5F9">
    Code<tspan fill="#00D4FF">Splash</tspan>
  </text>

  <text font-family="Space Grotesk, Segoe UI, Helvetica, Arial, sans-serif" font-size="76" font-weight="700" fill="#F1F5F9" letter-spacing="-1.5">
    <tspan x="96" y="330">Aprende tecnología y</tspan>
    <tspan x="96" y="420">resuelve tareas <tspan fill="url(#accent)">en segundos</tspan></tspan>
  </text>

  <text x="96" y="500" font-family="Inter, Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#94A3B8">
    Artículos en español · Herramientas gratuitas 100 % en tu navegador
  </text>

  <rect x="96" y="548" width="160" height="6" rx="3" fill="url(#accent)"/>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(output);
console.log(`Imagen OG generada en ${output}`);
