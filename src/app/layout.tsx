import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { BrandProvider } from "@/context/BrandContext";
import { getBrandName } from "@/lib/brand";
import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const domain = headersList.get("host") || "simplagents.com";
  const brandName = getBrandName(domain);

  // Determine protocol (use http for localhost, https for production)
  const protocol = domain.includes("localhost") ? "http" : "https";
  const siteUrl = `${protocol}://${domain}`;

  // Optional: Create a clean social handle from the brand name (e.g., "SimplAgents" -> "@simplagents")
  const socialHandle = `@${brandName.replace(/\s+/g, '').toLowerCase()}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${brandName} | Build Intelligent FAQ Bots, Agents & Automations`,
      template: `%s | ${brandName}`,
    },
    description: `${brandName} empowers businesses to create intelligent FAQ bots, agentic AI workflows, and automation systems effortlessly. Connect, train, and deploy AI agents without writing a single line of code.`,
    keywords: [
      "AI chatbot",
      "FAQ bot",
      "AI automation",
      "Agentic AI",
      "RAG system",
      brandName,
      "AI assistant builder",
      "no-code AI platform",
      "AI workflow automation",
    ],
    authors: [{ name: `${brandName} Team`, url: siteUrl }],
    creator: brandName,
    publisher: brandName,
    alternates: {
      canonical: siteUrl, // Dynamically set to the current domain
    },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
    openGraph: {
      title: `${brandName} | Build Intelligent FAQ Bots & Automations`,
      description: `Create, train, and deploy AI-powered chatbots and automation flows instantly. Power your business with intelligent conversational AI from ${brandName}.`,
      url: siteUrl,
      siteName: brandName,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${siteUrl}/newlogo.png`, // Uses dynamic domain for the OG image
          width: 1200,
          height: 630,
          alt: `${brandName} - Build Intelligent FAQ Bots and Agents`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brandName} | Build Intelligent FAQ Bots & Automations`,
      description: `Design and deploy smart chatbots, RAG systems, and AI workflows using ${brandName}’s visual interface — no coding required.`,
      site: socialHandle,
      creator: socialHandle,
      images: [`${siteUrl}/newlogo.png`],
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon-32x32.png",
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const domain = headersList.get("host") || "simplagents.com";
  const brandName = getBrandName(domain);

  return (
    <html
      lang="en"
      className={`${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-[rgb(var(--teal))]/30">
        <BrandProvider brandName={brandName}>
          <Navbar />
          <main className="flex-1 flex flex-col pt-16">
            {children}
          </main>
          <Footer />
        </BrandProvider>
      </body>
    </html>
  );
}