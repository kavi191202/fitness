
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FITBEGIN | Start Your Fitness Journey",
  description:
    "Transform your body and mind with FITBEGIN. Explore fitness training, personal trainers, nutrition plans and gym facilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
