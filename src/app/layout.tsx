import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Divy Veda | 100% Natural Ayurvedic Hair Oil",
  description: "Pure & Handcrafted Hair Oil based on 20+ years of traditional Ayurvedic wisdom. No chemicals, all natural. Made in Palitana, Bhavnagar.",
  keywords: ["Ayurvedic Hair Oil", "Bhringraj Oil", "Natural Hair Care", "Divy Veda", "Handcrafted Oil", "No Chemicals"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-body" suppressHydrationWarning>
        
        {/* Vanilla DOM Intro Screen */}
        <div id="intro" suppressHydrationWarning className="fixed top-0 left-0 w-full h-full bg-[#0b0b0b] items-center justify-center z-[9999]" style={{ display: 'flex' }}>
          <div id="intro-smoke"></div>
          <div id="intro-logo" className="flex flex-col items-center">
            <span className="text-5xl md:text-7xl font-heading font-black tracking-tighter text-white">
              DIVY<span className="font-medium italic">VEDA</span>
            </span>
            <span className="text-sm md:text-xl uppercase font-bold tracking-[0.2em] -mt-1 text-gold">
              Ayurvedic Wisdom
            </span>
          </div>
        </div>
        <script dangerouslySetInnerHTML={{ __html: `
          const runIntro = () => {
            const intro = document.getElementById("intro");
            const introLogo = document.getElementById("intro-logo");
            const navLogo = document.getElementById("nav-logo-target");

            if (!intro || !introLogo || !navLogo) return;

            // Hide actual navbar logo initially so intro logo handles it
            navLogo.style.opacity = "0";

            // Step 1: Wait exactly 0.5 sec (500ms) then move
            setTimeout(() => {
              const rect = navLogo.getBoundingClientRect();
              const logoRect = introLogo.getBoundingClientRect();
              
              // Find the scale by comparing heights dynamically
              const scaleRatio = rect.height / logoRect.height;
              
              introLogo.style.position = "fixed";
              // We lock its current position
              introLogo.style.top = logoRect.top + "px";
              introLogo.style.left = logoRect.left + "px";
              introLogo.style.margin = "0";
              
              // Force browser reflow to accept the fixed pos before transitioning
              void introLogo.offsetWidth;
              
              // Move intro logo exactly to navbar logo position and scale
              introLogo.style.top = rect.top + "px";
              introLogo.style.left = rect.left + "px";
              introLogo.style.transform = "scale(" + scaleRatio + ")";
              introLogo.style.transformOrigin = "top left";
            }, 600);

            // Step 2: Fade out the black background as it moves
            setTimeout(() => {
              intro.style.backgroundColor = "transparent";
              intro.style.transition = "background-color 0.8s ease";
            }, 600);

            // Step 3: Add glow as it arrives
            setTimeout(() => {
              introLogo.classList.add("glow");
            }, 1700);

            // Step 4: Remove intro completely
            setTimeout(() => {
              intro.style.display = "none";
              navLogo.style.opacity = "1";
            }, 2500);
          };

          if (document.readyState === "complete") {
            runIntro();
          } else {
            window.addEventListener("load", runIntro);
          }
        `}} />

        <SmoothScroll>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
