import type { Metadata } from "next";
import { Lato } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { STORE_NAME } from "@/lib/utils/constants";
import { Providers } from "@/app/providers";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${STORE_NAME} | Modern E-commerce`,
    template: `%s | ${STORE_NAME}`,
  },
  description:
    "Browse curated products with category, brand, price filters, accessible pagination, and fast product detail pages.",
  openGraph: {
    title: `${STORE_NAME} | Modern E-commerce`,
    description:
      "A polished Next.js product listing and product detail experience powered by DummyJSON.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="font-sans">
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
