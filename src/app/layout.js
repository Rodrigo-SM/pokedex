
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import {Header} from '../app/components/header'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pokemon",
  icons: {
    icon: '/pokebola.png'
  },
  description: "Aprendendo poke api",
};

export default function RootLayout({ children }) {


async function buscarPokemon(nome) {
    // lógica da API
  }



  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>

    
      <body>
        
        <Header/>
         
      
        
        {children}</body>
    </html>
  );
}
