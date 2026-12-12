import type { Metadata } from "next";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://jaiservices.store").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "The No Excuses Year | 12 Research-Backed Plans for a Better Year",
  description:
    "Discover The No Excuses Year, a practical eBook with 12 research-backed plans, actionable habits, a 12-month roadmap, and tools to help you follow through.",
  openGraph: {
    url: siteUrl,
    siteName: "Jai services Ltd. — The No Excuses Year",
    title: "The No Excuses Year | 12 Research-Backed Plans for a Better Year",
    description:
      "12 Resolutions. 12 Research-Backed Plans. Zero Excuses. A practical digital playbook with 7-day starter plans, if-then rules, a 12-month roadmap, and printable tools.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The No Excuses Year | 12 Research-Backed Plans for a Better Year",
    description:
      "12 Resolutions. 12 Research-Backed Plans. Zero Excuses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-[#182033] antialiased selection:bg-[#F5A500] selection:text-[#14223F]">
        {children}
      </body>
    </html>
  );
}
