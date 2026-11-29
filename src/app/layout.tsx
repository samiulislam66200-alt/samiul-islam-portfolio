import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { profileData } from "@/data";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profileData.name} — ${profileData.role}`,
  description:
    profileData.subheadline || `${profileData.name} — ${profileData.role}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-[#04060e] text-slate-200 antialiased">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
