import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFooter } from "@/ui/site/SiteFooter";
import { SiteNav } from "@/ui/site/SiteNav";
import { THEME_SCRIPT } from "@/ui/site/theme";

import "./globals.css";

export const metadata: Metadata = {
  title: "Kylver",
  description: "Learn to read the Elder Futhark.",
  openGraph: { title: "Kylver", description: "Learn to read the Elder Futhark.", type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script sets data-theme before React loads, so the attribute differs from the server's.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
