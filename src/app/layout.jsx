import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Cappy Automations",
  description: "Automate Your Business",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Link to your favicon */}
        <link rel="icon" href="/images/aaa-logo.jpg" type="image/png" />
        {/* Facebook Pixel Code */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
