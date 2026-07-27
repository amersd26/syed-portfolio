import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Syed Amer | Data Analyst Portfolio",
  description:
    "Premium personal portfolio for Syed Amer, a Data Analyst, Power BI Developer, and Business Intelligence Analyst based in Hyderabad, India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body">
        {children}
      </body>
    </html>
  );
}