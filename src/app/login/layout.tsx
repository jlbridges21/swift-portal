import type { Metadata } from "next";
import { BrandProvider } from "@/components/brand/brand-provider";
import { publicHostBrand } from "@/lib/public-host-chrome";

import { tenantAppViewport } from "@/lib/pwa/viewport";

/** Installed app: status bar matches the header surface. */
export const generateViewport = tenantAppViewport;

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { host, metadata } = await publicHostBrand();
  // Sign-in pages stay out of search results; links on them are still followed.
  const robots = { index: false, follow: true };
  if (host.kind === "tenant") return { ...metadata, robots };
  return {
    title: { absolute: "Log in | ShootPortal" },
    description: "Log in to your ShootPortal account to manage projects, clients, bookings and deliveries.",
    robots,
  };
}

export default async function LoginLayout({ children }: { children: React.ReactNode }) {
  // Same theme as the business's client portal (Light / Dark / Primary color).
  const { brand, surfaceMode } = await publicHostBrand();
  return <BrandProvider brand={brand} surfaceMode={surfaceMode}>{children}</BrandProvider>;
}
