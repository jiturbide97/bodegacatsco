import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Bodega Cats Collective",
  description:
    "Visit NYC bodegas, collect stamps, customize your cat. A love letter to the bodega cats of New York.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="paper-bg min-h-screen font-body">
        <Navigation />
        <main className="pt-16">{children}</main>
        <footer className="mt-24 border-t-2 border-bodega-ink/20 py-8 text-center text-sm text-bodega-ink/60">
          Made with love for the bodega cats of NYC.
        </footer>
      </body>
    </html>
  );
}
