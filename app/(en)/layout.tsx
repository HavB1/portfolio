import type React from "react";
import { RootLayout, siteMetadata, siteViewport } from "@/components/site/root-layout";

export const metadata = siteMetadata("en");
export const viewport = siteViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout locale="en">{children}</RootLayout>;
}
