import type React from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "@/app/globals.css";
import { TRPCReactProvider } from "@/trpc/client";
import { dictionaries, homePath, type Locale } from "./i18n";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = "https://portfolio.ditolab.com";

export function siteMetadata(locale: Locale): Metadata {
  const { title, description, keywords, ogLocale } = dictionaries[locale].meta;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords,
    authors: [{ name: "Ditolab" }],
    alternates: {
      canonical: homePath[locale],
      languages: {
        en: homePath.en,
        fr: homePath.fr,
        "x-default": homePath.en,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `${siteUrl}${homePath[locale] === "/" ? "" : homePath[locale]}`,
      locale: ogLocale,
      alternateLocale: locale === "en" ? "fr_CA" : "en_CA",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export const siteViewport: Viewport = {
  themeColor: "#0b0c0d",
  colorScheme: "dark",
};

export function RootLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale === "fr" ? "fr-CA" : "en"} className="scroll-smooth">
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <TRPCReactProvider>{children}</TRPCReactProvider>
        <Analytics />
      </body>
    </html>
  );
}
