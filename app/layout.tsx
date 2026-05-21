import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Tax Compliance Checker — Ensure Freelance Invoices Meet Tax Requirements",
  description: "AI-powered invoice compliance checker for freelancers. Scan invoices for missing VAT numbers, incorrect tax rates, and formatting issues before sending."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="27324066-da7b-4243-b650-7c43f86f468d"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
