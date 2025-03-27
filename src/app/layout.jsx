'use client';
import { Geist, Geist_Mono } from "next/font/google";
import './normalize.css';
import './layout.scss'
import "./globals.scss";
import Navbar from "@/components/navbar";
import Content from "./constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const metadata = {
  title: Content.Site.title,
  description: Content.Site.description,
};

export default function RootLayout({ children }) {

  return (
    <html lang="en" data-theme="light">

      <head>

        <title>{metadata.title}</title>

        <meta name="description" content={metadata.description} />

        <meta name="keywords" content={Content.Site.keywords} />

        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <meta charSet="utf-8" />

        <link rel="preconnect" href="https://fonts.gstatic.com" />

        <link rel="icon" href="/favicon.ico" />

        <style>{geistSans.styles}</style>

        <style>{geistMono.styles}</style>

      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Navbar />
        <div className="bxc-container">
          {children}
        </div>
      </body>
    </html>
  );
}
