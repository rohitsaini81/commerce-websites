import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SYNTREX DIAGNOSTICS — 24×7 Automated Diagnostic & Pathology Laboratory",
  description:
    "SYNTREX DIAGNOSTICS provides 24x7 automated clinical pathology, full-time pathologist oversight, home sample collection, and rapid digital reports in Chandigarh, Gwalior, and Delhi.",
  openGraph: {
    title: "SYNTREX DIAGNOSTICS — 24×7 Automated Diagnostic & Pathology Laboratory",
    description:
      "Comprehensive health checkup packages, automated biochemistry, hematology, microbiology, serology, and histopathology with 8 AM – 8 PM home sample collection.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SYNTREX DIAGNOSTICS — 24×7 Automated Diagnostic & Pathology Laboratory",
    description:
      "Comprehensive health checkup packages, automated biochemistry, hematology, microbiology, serology, and histopathology with 8 AM – 8 PM home sample collection.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&family=Public+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-[#fef104] selection:text-[#031d54]">
        {children}
      </body>
    </html>
  );
}
