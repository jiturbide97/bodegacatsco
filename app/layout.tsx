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
      </body>
    </html>
  );
}
