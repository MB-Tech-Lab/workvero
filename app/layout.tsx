import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: "Workvero — Turn conversations into customers",
    template: "%s | Workvero",
  },
  description:
    "Workvero helps businesses automate conversations, capture leads, manage contacts, and follow up across WhatsApp and social channels from one workspace.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "Workvero — Turn conversations into customers",
    description:
      "Workvero helps businesses automate conversations, capture leads, manage contacts, and follow up across WhatsApp and social channels from one workspace.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    siteName: "Workvero",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Workvero — Make work work for you.",
    description:
      "AI-powered social messaging automation with visual workflows, Native WhatsApp, unified Inbox, and CRM.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark"||(!localStorage.getItem("theme")&&matchMedia("(prefers-color-scheme:dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
