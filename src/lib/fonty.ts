import { Barlow, Poppins } from "next/font/google";

// Kierunek v2 (docs/design/kierunek.md): Poppins jak na starej stronie (cała strona), Barlow tylko w danych
// (tabele, rozmiary; Poppins ma cyfry proporcjonalne). latin-ext = ąćęłńśźż (w latin jest tylko ó).
// Jeden moduł dla wszystkich root layoutów (pl, [lang], global-not-found): te same pliki fontów.
export const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});
export const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});
