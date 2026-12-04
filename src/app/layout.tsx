import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext", "cyrillic-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Планинарски дом Јединство | Фрушка гора · Иришки венац",
  description:
    "Твоја полазна тачка на Фрушкој гори. Смештај (30 кревета), домаћи ресторан (до 100 места), вођене туре, GPX стазе и догађаји у природи на Иришком венцу.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className={`${lora.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-[#6e1919] selection:text-[#faf3e8]">
        {children}
      </body>
    </html>
  );
}
