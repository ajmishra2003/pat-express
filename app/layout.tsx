import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "./component/header";
import Footer from "./component/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PAT Express | 3PL Logistics, Freight & Warehousing",
  description:
    "Reliable 3PL logistics, warehousing, freight forwarding and distribution services for businesses in Brisbane and Sydney.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <Header />
      <body className="min-h-full flex flex-col">{children}</body>

      <Footer />
    </html>
  );
}
