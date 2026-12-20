import { Space_Grotesk, Fraunces } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://ebe.example"),
  title: "EBE — Elegant Built Environment",
  description:
    "EBE (Elegant Built Environment) is the strategic design partner behind real estate builders — brand strategy, identity, 3D visualization and graphic design that make the build unforgettable.",
  keywords: [
    "EBE",
    "Elegant Built Environment",
    "real estate branding",
    "architecture branding",
    "3D visualization",
    "property marketing",
    "design consulting",
  ],
  openGraph: {
    title: "EBE — Elegant Built Environment",
    description:
      "The strategic design brain behind real estate builders: brand strategy, identity, and 3D visualization.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport = {
  themeColor: "#0c0e0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
