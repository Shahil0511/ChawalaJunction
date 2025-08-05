import { Reem_Kufi } from "next/font/google";
import { Analytics } from '@vercel/analytics/react'
import "./globals.css";

// Load the Reem Kufi font
const reemKufi = Reem_Kufi({
  variable: "--font-reem-kufi",
  subsets: ["latin"],
});

export const metadata = {
  title: "Chawala's",
  description: "The Chawala's Tandoori Junction",
  icons: {
  icon: [
    { url: "/favicon.ico" },
    { url: "/favicon.png", type: "image/png" },
  ],
},


  
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${reemKufi.variable} antialiased`}>
        {children}
          <Analytics />
      </body>
    </html>
  );
}
