/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Insignia "N" de Next.js (dev-mode route indicator, abajo-izq): se ve en
  // pantalla como si fuera parte de la página aunque no lo sea. Off en dev.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // El boceto v0 es HTML estático de referencia: fuera del build de Next.
  outputFileTracingExcludes: {
    "*": ["./boceto/**", "./.agents/**"],
  },
};

export default nextConfig;
