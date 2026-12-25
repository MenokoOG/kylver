import { expect, test } from "vitest";

import { contentSecurityPolicy, securityHeaders } from "./security-headers";

test("the production policy keeps everything to this site and allows no eval", () => {
  const policy = contentSecurityPolicy(false);
  expect(policy).toContain("default-src 'self'");
  expect(policy).toContain("object-src 'none'");
  expect(policy).toContain("frame-ancestors 'none'");
  expect(policy).toContain("connect-src 'self'");
  expect(policy).not.toContain("unsafe-eval");
  expect(policy).not.toMatch(/https?:/);
});

test("only the development policy allows eval", () => {
  expect(contentSecurityPolicy(true)).toContain("'unsafe-eval'");
});

test("every response gets the full set of headers, each once", () => {
  const keys = securityHeaders(false).map(({ key }) => key);
  expect(keys).toEqual([
    "Content-Security-Policy",
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Cross-Origin-Opener-Policy",
    "Permissions-Policy",
  ]);
  expect(new Set(keys).size).toBe(keys.length);
});

test("browsers are told to stay on https for two years", () => {
  const hsts = securityHeaders(false).find(({ key }) => key === "Strict-Transport-Security");
  expect(hsts?.value).toBe("max-age=63072000; includeSubDomains");
});
