import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteNav } from "@/ui/site/SiteNav";

import "./globals.css";

export const metadata: Metadata = {
  title: "Kylver",
  description: "Learn to read the Elder Futhark.",
  openGraph: { title: "Kylver", description: "Learn to read the Elder Futhark.", type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
