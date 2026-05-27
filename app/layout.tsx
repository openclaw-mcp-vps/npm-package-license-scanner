import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "npm License Scanner — Detect Risky Licenses in Your Dependencies",
  description: "Scan your package.json for GPL, AGPL, and other copyleft licenses that could create legal issues for your proprietary software."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="368f169a-eced-4c20-b305-3a9c1b7afef0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
