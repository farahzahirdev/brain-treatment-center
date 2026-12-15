import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PHONE_NUMBER, SITE_NAME } from "@/lib/constants";

const display = Red_Hat_Display({ subsets: ["latin"], variable: "--font-display" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text" });

const description = `Drug-free, noninvasive TMS therapy personalized to your brainwaves. FDA-cleared equipment, in-network with TRICARE for eligible depression TMS. Free consultation: ${PHONE_NUMBER}.`;

export const metadata: Metadata = {
  title: `Personalized TMS Therapy in Newport Beach | ${SITE_NAME}`,
  description,
  icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
  openGraph: {
    title: "Recover brain function with personalized TMS therapy",
    description,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Script src="https://go.4tms.com/js/form_embed.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
