import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollWrapper from "@/components/SmoothScrollWrapper";
import ClientLayout from "./ClientLayout";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/context/ThemeContext"; // ✅ add this

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "FYT",
  description: "Fashion Your Taste",
  icons: {
    icon: "LOGO.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider> {/* ✅ wrap everything inside */}
          <SmoothScrollWrapper>
            <ClientLayout>{children}</ClientLayout>
            <Toaster richColors position="top-center" />
          </SmoothScrollWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
