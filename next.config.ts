import type { NextConfig } from "next";

import { securityHeaders } from "./src/server/security-headers";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  headers: () =>
    Promise.resolve([{ source: "/:path*", headers: securityHeaders(process.env.NODE_ENV === "development") }]),
};

export default nextConfig;
