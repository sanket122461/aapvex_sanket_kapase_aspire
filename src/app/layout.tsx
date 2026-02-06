import { Poppins } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import GoogleAnalyticsTracker from "@/components/GoogleAnalyticsTracker";
import Script from "next/script";

const font = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={font.className}>
        <Providers>{children}</Providers>
        
        
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-FGPHJ0NEL5"></script>
 
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-FGPHJ0NEL5');
          `}
        </Script>
        {/* THEN track route changes */}
        <GoogleAnalyticsTracker />

      </body>
    </html>
  );
}
