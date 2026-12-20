const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
];

if (process.env.NODE_ENV === 'production' && process.env.SITE_URL?.startsWith('https://')) {
  securityHeaders.push({ key: 'Strict-Transport-Security', value: 'max-age=31536000' });
}

const privateFiles = ['./Archiv/**/*', './.gallery-data/**/*', './.env*'];

export default {
  poweredByHeader: false,
  outputFileTracingExcludes: { '/*': privateFiles, 'next-server': privateFiles },
  outputFileTracingIncludes: { '/gallery-media/*': ['./seed-images/**/*.webp', './seed-images/**/*.jpg'] },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/admin/:path*', headers: [{ key: 'Cache-Control', value: 'private, no-store' }] },
    ];
  },
};
