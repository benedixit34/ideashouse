import CookieConsent from "@/components/Cookies";
import type { Metadata } from "next";
import { ReCaptchaProvider } from "next-recaptcha-v3";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";
import StoreProvider from "./StoreProvider";
import { neueMontreal } from "./ui/fonts";

export const metadata: Metadata = {
  title: "Ideas House Africa",
  description: "Ideas House website.",
  metadataBase: new URL("https://ideashouse.africa/"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "de-DE": "/de-DE",
    },
  },
  openGraph: {
    // images: '/og-image.png',
    images: [
      {
        url: "./icon.ico",
        width: 100,
        height: 100,
        alt: "OG Image Alt",
      },
    ],
  },
  icons: {
    icon: "icon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <StoreProvider>
        <CookieConsent />
        <ReCaptchaProvider reCaptchaKey="6LeaFPgpAAAAAJPHFVlA7lJ1Ds4zXLNo1Hy2_M-K">
          <body className={`${neueMontreal.className} antialiased`}>
            <NextTopLoader
              color="#ffcb28"
              initialPosition={0.08}
              crawlSpeed={200}
              height={6}
              crawl={true}
              showSpinner={false}
              easing="ease"
              speed={500}
              shadow="0 0 10px #ffcb28,0 0 5px #ffcb28"
            />
            {children}
          </body>
        </ReCaptchaProvider>
      </StoreProvider>
    </html>
  );
}
