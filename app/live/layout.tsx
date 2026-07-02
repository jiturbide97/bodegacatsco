import type { Metadata } from "next";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Bodega Cats Collective",
  description:
    "Visit NYC bodegas, collect stamps, customize your cat. A love letter to the bodega cats of New York.",
};

// The real site lives under /live while the public homepage shows the
// under-construction ("currently catnapping") screen.
export default function LiveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navigation />
      <div className="pt-16">{children}</div>
      <footer className="mt-24 border-t-2 border-bodega-ink/20 py-8 text-center text-sm text-bodega-ink/60">
        Made with love for the bodega cats of NYC.
      </footer>
    </>
  );
}
