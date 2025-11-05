import "../styles/globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "../components/ThemeProvider";
import { LanguageProvider } from "../components/i18n/LanguageProvider";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-480c6c3d.vercel.app"),
  title: {
    default: "Horoscopes Love",
    template: "%s | Horoscopes Love"
  },
  description:
    "Horoscopes Love - Cinematic astrology, compatibility tools, and multilingual experience.",
  keywords: [
    "horoscope",
    "astrology",
    "compatibility",
    "zodiac",
    "love",
    "daily horoscope"
  ],
  openGraph: {
    title: "Horoscopes Love",
    description:
      "Cinematic astrology experience with offline tools, multilingual, and dark/light themes.",
    url: "https://agentic-480c6c3d.vercel.app",
    siteName: "Horoscopes Love",
    type: "website"
  },
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function(){
              try {
                var t = localStorage.getItem('hl_theme');
                if (t) document.documentElement.classList.add(t);
              } catch (e) {}
            })();
          `
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Horoscopes Love",
              url: "https://agentic-480c6c3d.vercel.app",
              inLanguage: ["en", "hi", "mr", "de", "ne", "ru"]
            })
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <ThemeProvider>
            <Header />
            <main className="container">
              {children}
            </main>
            <Footer />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
