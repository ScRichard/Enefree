import type { Metadata } from "next";
import SmoothAnchorNavigation from "@/components/navigation/SmoothAnchorNavigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "enefree | Čistá energia pre váš domov",
  description:
    "Solárne panely, tepelné čerpadlá a inteligentné energetické riešenia pre domácnosti a firmy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sk" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SmoothAnchorNavigation />
        {children}
      </body>
    </html>
  );
}
