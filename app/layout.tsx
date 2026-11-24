import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "WE Fest 2027 — Country Heaven in ’27",
  description: "Country music’s biggest stars, legendary camping and unforgettable summer memories. August 4–7, 2027 at Soo Pass Ranch in Detroit Lakes, Minnesota.",
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
