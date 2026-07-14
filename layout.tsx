import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dra. Marta Dantas | Psicóloga Clínica - TCC em Sousa, PB",
  description: "Dra. Marta Dantas, Psicóloga Clínica (CRP 13/11044). Atendimento presencial na Casa de Saúde Bom Jesus em Sousa, PB e sessões online para todo o Brasil. Especialista em Terapia Cognitivo-Comportamental.",
  keywords: ["Psicóloga Sousa", "Marta Dantas Psicóloga", "TCC Sousa", "Psicoterapia Online", "Casa de Saúde Bom Jesus", "Terapia Cognitivo-Comportamental", "Psicólogo PB"],
  authors: [{ name: "Dra. Marta Dantas" }],
  openGraph: {
    title: "Dra. Marta Dantas | Psicóloga Clínica",
    description: "Atendimento presencial na Casa de Saúde Bom Jesus em Sousa, PB e sessões online para todo o Brasil.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${lora.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
