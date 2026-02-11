import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/component/NavBar";
import Footer from "@/component/Footer";
import SessionWrapper from "@/component/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Get Me A Chai",
  description: "this next app for chai lover's",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionWrapper>
          <NavBar />
          <div className="relative w-full overflow-hidden bg-black">
            {/* Grid background */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]" />

            {/* Radial glow */}
            <div className="absolute left-1/2 -top-50 z-0 h-200 w-200 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_400px_at_center,#fbfbfb36,transparent)]" />

            {/* Content */}
            <div className="relative z-10">
              {children}
            </div>
          </div>



          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
