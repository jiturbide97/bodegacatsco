import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";
// Navigation hidden while the site is under construction.
// import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Bodega Cats Collective — Currently catnapping",
  description:
    "The Bodega Cats Collective site is currently a work in progress. Check back soon.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="paper-bg min-h-screen font-body">
        {/* <Navigation /> */}
        <main>{children}</main>
        <footer className="mt-12 border-t-2 border-bodega-ink/20 py-8 text-center text-sm text-bodega-ink/60">
          Made with love for the bodega cats of NYC.
        </footer>
      </body>
    </html>
  );
}
