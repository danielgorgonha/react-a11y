import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";
import { AccessibilityProvider } from "@/components/AccessibilityProvider";
import "./globals.css";

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Desenvolvendo uma web acessível | React A11y",
  description: "Aprendendo acessibilidade web com React e Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${robotoMono.variable} antialiased`}
      >
        <AccessibilityProvider>
          {children}
        </AccessibilityProvider>
      </body>
    </html>
  );
}
