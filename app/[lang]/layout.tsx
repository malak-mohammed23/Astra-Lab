import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic, Source_Serif_4 } from "next/font/google";
import "../globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionProvider } from "@/components/MotionProvider";
import { dirOf, isLocale, locales, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-arabic",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const description =
    lang === "ar"
      ? "منصة تعليمية ثنائية اللغة لعلم الفلك والفيزياء الفلكية: تعلّم، استكشف، تحقّق، فسّر."
      : "A bilingual astronomy and astrophysics learning platform: Learn, Explore, Investigate, Explain.";
  return {
    title: { default: `ASTRA LAB — ${t(ui.tagline, lang)}`, template: "%s · ASTRA LAB" },
    description,
    alternates: { languages: { en: "/en", ar: "/ar" } },
    icons: { icon: "/icon.svg" },
  };
}

/** Runs before paint: apply the saved theme (or the system preference) to avoid a flash. */
const themeScript = `(function(){try{var t=localStorage.getItem('astra-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      className={`${geist.variable} ${geistMono.variable} ${serif.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-medium focus:text-accent-ink"
        >
          {t(ui.skip, lang)}
        </a>
        <MotionProvider>
          <SiteHeader lang={lang} />
          <main id="main" tabIndex={-1} className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-10 sm:px-8 focus:outline-none">
            {children}
          </main>
          <SiteFooter lang={lang} />
        </MotionProvider>
      </body>
    </html>
  );
}
