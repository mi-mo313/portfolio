import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteUrl } from "@/content/profile";
import "./globals.css";

const tajawal = localFont({
  variable: "--font-tajawal",
  display: "swap",
  src: [
    { path: "./fonts/Tajawal-Regular.woff2", weight: "400" },
    { path: "./fonts/Tajawal-Medium.woff2", weight: "500" },
    { path: "./fonts/Tajawal-Bold.woff2", weight: "700" },
    { path: "./fonts/Tajawal-ExtraBold.woff2", weight: "800" },
  ],
});

const title = "Mohammad Almasri, software engineer";
const description =
  "Web and mobile software engineer. Rebuilding the Matterix school platform: web app, mobile app, real-time chat, equation editor, live classes and payments.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Mohammad Almasri" },
  description,
  openGraph: { title, description, url: "/", siteName: "Mohammad Almasri", type: "website" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#4e54a4" },
    { media: "(prefers-color-scheme: dark)", color: "#202127" },
  ],
};

/** Runs before the first paint, so a stored or system theme never flashes. */
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${tajawal.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="button button-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0"
        >
          <span>Skip to content</span>
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
