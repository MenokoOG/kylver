export interface Header {
  key: string;
  value: string;
}

/**
 * The content security policy. Scripts and styles may be inline because the pages are built ahead
 * of time: Next.js writes its start-up data into inline scripts, and a per-request nonce would mean
 * rendering every page on the server. Everything else is held to this site alone.
 */
export function contentSecurityPolicy(development: boolean): string {
  // React's development build needs eval for its error overlay. The production build doesn't.
  const scripts = development ? "'self' 'unsafe-inline' 'unsafe-eval'" : "'self' 'unsafe-inline'";
  return [
    "default-src 'self'",
    `script-src ${scripts}`,
    "style-src 'self' 'unsafe-inline'",
    // A bindrune is drawn to a canvas from an SVG held in memory before it is saved as a PNG.
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

/** Headers sent with every response. */
export function securityHeaders(development: boolean): Header[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(development) },
    // Two years. Browsers ignore it over plain http, so a local server is unaffected.
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  ];
}
