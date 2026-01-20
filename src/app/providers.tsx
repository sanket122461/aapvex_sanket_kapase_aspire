"use client";

import { useEffect, useState } from "react";
import { ThemeProvider } from "next-themes";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // prevents hydration & build issues
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <Header />
      {children}
      <Footer />
      <ScrollToTop />
    </ThemeProvider>
  );
}
