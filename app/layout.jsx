import { Bebas_Neue, Inter } from "next/font/google";
import { fisherman } from "@/data/site";
import "./globals.css";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: `${fisherman.name} | Meet the Fisherman`,
  description: "Meet the fisherman: offshore tuna trips, gear, catches and the NYPD fishing club.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
