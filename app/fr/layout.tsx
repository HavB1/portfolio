import type React from "react";
import { RootLayout, siteMetadata, siteViewport } from "@/components/site/root-layout";

export const metadata = siteMetadata("fr");
export const viewport = siteViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout locale="fr">{children}</RootLayout>;
}
