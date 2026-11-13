/** @type {import('next').NextConfig} */
const nextConfig = {
  // Invitaciones privadas: solo accesibles con el link, sin enlaces desde la web y fuera de buscadores.
  async rewrites() {
    return [
      { source: '/i/:slug', destination: '/i/:slug/index.html' },
    ];
  },
  async headers() {
    return [
      {
        source: '/i/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      },
    ];
  },
};

export default nextConfig;
