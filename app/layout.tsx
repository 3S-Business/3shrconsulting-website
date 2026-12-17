import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/ui";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://3shrconsulting.com"),
  title: {
    default: "3S HR Consulting | HR Consulting Company in Dubai, UAE",
    template: "%s | 3S HR Consulting",
  },
  description:
    "3S HR Consulting is your one-stop HR partner in the UAE: recruitment, Emiratisation, HR outsourcing, HR Compliance Bundle, HR audits, employee handbooks and training for start-ups, SMEs and growing companies.",
  keywords: ["HR consulting Dubai", "HR outsourcing UAE", "Emiratisation recruitment", "HR compliance UAE", "HR audit UAE", "recruitment agency Dubai"],
  openGraph: {
    title: "3S HR Consulting | Your HR Partner in the UAE",
    description: "Recruitment, Emiratisation, HR outsourcing, HR audits and complete HR setup for UAE businesses.",
    images: ["/logo.png"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
