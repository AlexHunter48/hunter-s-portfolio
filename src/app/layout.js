import { Instrument_Serif, Manrope, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import ThemeProvider from "./providers";
import Header from "./_components/shared/Header";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Opia Prosper — Software Engineer & Creative Developer",
    template: "%s | Opia Prosper",
  },
  description:
    "Independent problem solver building thoughtful web applications and digital products that matter.",
  openGraph: {
    title: "Opia Prosper — Software Engineer & Creative Developer",
    description:
      "Independent problem solver building thoughtful web applications and digital products that matter.",
    siteName: "Opia Prosper",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {" "}
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
