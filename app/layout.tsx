import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Del Barrio — Restaurante porteño",
  description: "Una mesa porteña en Pedro Montt. Cocina con memoria, nombres de barrio y ganas de compartir.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
