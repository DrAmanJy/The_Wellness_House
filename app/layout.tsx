import type { Metadata } from "next";
import { headers } from "next/headers";
import localFont from "next/font/local";
import "./globals.css";
import { CustomerProvider } from "@/context/customer-context";
import { StoreProvider } from "@/context/store-context";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SearchModal } from "@/components/search-modal";
import { ToastContainer } from "@/components/toast-container";
import { CartDrawer } from "@/components/cart-drawer";
import { RxUploadModal } from "@/components/rx-upload-modal";
import { RouteProgress } from "@/components/motion";
import { catalog, published } from "@/server/modules/content/public";
import { jsonLd } from "@/server/modules/content/seo";
import { origin } from "@/server/security/http";
export const dynamic = "force-dynamic";
export const preferredRegion = "sin1";

const sans = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const config = (await published("site-config", "global"))?.content;
  const title = "The Wellness House | Daily Nutrition & Trusted Pharmacy",
    description =
      "From daily multivitamin gummies and family protein powders to doctor-prescribed medicines—delivered safely to your door.";
  const images = config?.defaultShareImage
    ? [config.defaultShareImage]
    : undefined;
  return {
    metadataBase: new URL(origin()),
    title,
    description,
    openGraph: { title, description, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [rituals, site] = await Promise.all([
    catalog(),
    published("site-config", "global"),
  ]);
  const config = site?.content;
  return (
    <html
      lang="en"
      className={sans.variable}
      suppressHydrationWarning
    >
      <body
        style={
          ({
            "--house-primary": "#1F3A2E",
            "--house-background": "#F7F5EE",
            backgroundColor: "#F7F5EE",
          } as React.CSSProperties)
        }
        className="min-h-screen flex flex-col bg-[#F7F5EE] text-[#1E2421] antialiased"
        suppressHydrationWarning
      >
        {config && (
          <script
            nonce={(await headers()).get("x-nonce") || undefined}
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: jsonLd({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "Organization",
                    "@id": origin() + "/#organization",
                    name: config.title,
                    url: origin(),
                    ...(config.logo
                      ? { logo: new URL(config.logo, origin()).href }
                      : {}),
                    email: config.contactEmail,
                  },
                  {
                    "@type": "WebSite",
                    "@id": origin() + "/#website",
                    name: config.title,
                    url: origin(),
                  },
                ],
              }),
            }}
          />
        )}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important} [style*="clip-path"]{clip-path:none!important}`}</style>
        </noscript>
        {config && (
          <style>
            {`[class~="bg-[#30473B]"]{background-color:#1F3A2E}[class~="text-[#30473B]"]{color:#1F3A2E}[class~="bg-[#F5F1E8]"]{background-color:#F7F5EE}` +
              (config.theme.font === "sans"
                ? ".font-serif{font-family:var(--font-sans)}"
                : "") +
              (config.theme.radius === "none"
                ? '[class*="rounded"]{border-radius:0}'
                : "")}
          </style>
        )}
        <RouteProgress />
        <CustomerProvider>
          <StoreProvider initialRituals={rituals} siteConfig={config}>
            <AnnouncementBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <SearchModal />
            <CartDrawer />
            <RxUploadModal />
            <ToastContainer />
          </StoreProvider>
        </CustomerProvider>
      </body>
    </html>
  );
}
