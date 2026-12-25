import localFont from "next/font/local";
import "./globals.css";

const ebe = localFont({
  src: "./fonts/EBE-Display-Regular.ttf",
  weight: "400",
  variable: "--font-ebe",
  display: "swap",
  adjustFontFallback: false,
});

const verlag = localFont({
  src: "./fonts/Verlag-Bold.ttf",
  weight: "700",
  variable: "--font-verlag",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const description =
  "Elegant Built Environment is an independent professional practice offering design, development and project advisory.";

export const metadata = {
  metadataBase: new URL("https://ebe.example"),
  title: "EBE — Elegant Built Environment",
  description,
  keywords: [
    "EBE",
    "Elegant Built Environment",
    "architecture",
    "real estate development",
    "development feasibility",
    "project advisory",
  ],
  openGraph: {
    title: "EBE — Elegant Built Environment",
    description,
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport = {
  themeColor: "#faf7ed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${ebe.variable} ${verlag.variable}`}>
      <body>{children}</body>
    </html>
  );
}
