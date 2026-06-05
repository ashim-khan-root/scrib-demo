
import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import Header from "./_components/Header";
import Footer from "./_components/Footer";

export const metadata: Metadata = {
  title: "Scribbes Demo App",
  description: "Created by Ashim Ahmad",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        
        <Providers>
          <Header/>
          {children}
        </Providers>
        <Footer/>
      </body>
    </html>
  );
}