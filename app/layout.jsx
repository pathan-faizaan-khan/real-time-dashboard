import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Real-Time Data Streaming Dashboard",
  description: "Enterprise real-time data streaming dashboard",
  keywords: "real-time, dashboard, streaming, websocket, financial analytics",
};

export const viewport = {
  themeColor: "#0d1117",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <head>
        <meta name="theme-color" content="#0d1117" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="min-h-screen overflow-y-auto overflow-x-hidden">{children}</body>
    </html>
  );
}
