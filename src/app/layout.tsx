import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import Header from "@/components/common/Header";
import ScrollSmootherProvider from "@/components/common/ScrollSmootherProvider";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Naufal Mumtaz - Fullstack Web Engineer",
  description: "Portfolio website made by Naufal Mumtaz",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en" className="scroll-smooth">
      <head></head>
      <body
        className={`${montserrat.className} antialiased flex flex-col items-center`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <ScrollSmootherProvider>
            <div className="w-full">{children}</div>
          </ScrollSmootherProvider>
        </ThemeProvider>
        <ToastContainer newestOnTop closeOnClick pauseOnHover={false} />
      </body>
    </html>
  );
}
