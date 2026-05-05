import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";

// const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "CampusMart",
  description: "It is a platform where students can buy,sell and exchange their items.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div>
        <SessionWrapper>
        <Navbar/>
        <div>
        {children}
        </div>
        <Footer/>
        </SessionWrapper>
        </div>
        </body>
    </html>
  );
}
