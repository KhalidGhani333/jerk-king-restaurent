import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Martian_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Footer } from "@/components/footer/Footer";
import { OrderingProvider } from "@/components/ordering/OrderingContext";
import { OrderModal } from "@/components/ordering/OrderModal";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const martian = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Jerk King - Authentic Caribbean Flavour Across North America",
  description:
    "Jerk King is a Caribbean fast-casual restaurant chain with 8 locations across Canada and the United States. Signature jerk chicken, oxtail, curry goat and fresh roti, charcoal-grilled daily.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${martian.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-cream text-charcoal antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <OrderingProvider>
          <ScrollProgress />
          <CustomCursor />
          <Header />
          <main id="main" className="flex-1 pb-16 lg:pb-0">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
          <OrderModal />
        </OrderingProvider>
      </body>
    </html>
  );
}
