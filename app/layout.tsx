import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header, Footer } from "@/components/layout/chrome";
import { productionOrigin, shouldIndex, siteName } from "@/lib/seo";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: siteName,
  metadataBase: productionOrigin,
  robots: { index: shouldIndex, follow: shouldIndex },
};

// Set only the root attribute before paint. Both icon states share the same markup.
const initialTheme = `try {
  if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light";
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
        <noscript><style>{".theme-toggle {display:none!important}"}</style></noscript>
      </head>
      <body id="top" tabIndex={-1}>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
