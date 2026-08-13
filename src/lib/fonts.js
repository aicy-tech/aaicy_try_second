import { Inter, Inter_Tight, Plus_Jakarta_Sans } from "next/font/google";

export const inter = Inter({ subsets: ["latin"] });

export const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});
