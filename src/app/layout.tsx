import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AspireAcademy — From Dreams to Degrees",
  description:
    "AspireAcademy helps students discover the right university, calculate their merit, find scholarships, prepare for entry tests, and plan their education journey with confidence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${jetbrainsMono.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-paper text-charcoal font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
