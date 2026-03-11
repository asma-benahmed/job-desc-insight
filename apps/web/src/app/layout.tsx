"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Create a QueryClient instance
const queryClient = new QueryClient();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* React Query context wraps the whole app */}
        <QueryClientProvider client={queryClient}>
          {children}

          {/* DevTools for debugging */}
          <ReactQueryDevtools initialIsOpen={false} />

          {/* Toast notifications */}
          <ToastContainer
            aria-label="toast"
            position="top-right"
            autoClose={3000}
            pauseOnHover
            draggable
          />
        </QueryClientProvider>
      </body>
    </html>
  );
}