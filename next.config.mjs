/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // El boceto v0 es HTML estático de referencia: fuera del build de Next.
  outputFileTracingExcludes: {
    "*": ["./boceto/**", "./.agents/**"],
  },
};

export default nextConfig;
