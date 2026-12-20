import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Outfit } from "next/font/google";
import Providers from "../components/Providers";
import "../components/tailwind.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Entertainment app",
  icons: { icon: "/assets/favicon-32x32.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${outfit.className} min-h-screen bg-[#10141E] text-white`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
