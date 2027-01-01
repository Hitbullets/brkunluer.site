import type { NextConfig } from "next"

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://vitals.vercel-insights.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
]

const nextConfig: NextConfig = {
  ...(process.env.NEXT_PUBLIC_HOSTINGER_STATIC ? { output: "export" as const, trailingSlash: true } : {}),
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    if (process.env.NEXT_PUBLIC_HOSTINGER_STATIC) return []
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ]
  },
  images: {
    unoptimized: Boolean(process.env.NEXT_PUBLIC_HOSTINGER_STATIC),
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
}

if (process.env.NEXT_PUBLIC_HOSTINGER_STATIC) delete nextConfig.headers
export default nextConfig
