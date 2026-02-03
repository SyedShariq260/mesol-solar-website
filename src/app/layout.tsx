import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mesol Solar - Pakistan’s Pioneer & Market-Leading Solar Distributor",
  description: "Premium solar solutions with Tier-1 global brands, innovative technologies, and trusted partnerships since 2016.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-off-white text-charcoal">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
          <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
            {/* Logo */}
            {/* Logo Image + Subtitle */}
<div className="flex flex-col items-start">
  <img
    src="/mesol.jpg"  // ← Apni image ka path yahin rakho
    alt="Mesol Solar Logo"
    className="h-20 md:h-24 lg:h-32 w-auto object-contain"  // ← Size badha diya: mobile 80px, tablet 96px, desktop 128px
  />
  <span className="text-sm md:text-base font-semibold text-charcoal opacity-90 tracking-wider uppercase mt-1">
    PAKISTAN’S PIONEER DISTRIBUTOR
  </span>
</div>



            {/* Links */}
            <div className="hidden md:flex space-x-10 text-lg font-semibold">
              <a href="/" className="hover:text-solar-green transition-all">Home</a>
              <a href="/about" className="hover:text-solar-green transition-all">About</a>
              <a href="/timeline" className="hover:text-solar-green transition-all">Timeline</a>
              <a href="/products" className="hover:text-solar-green transition-all">Products</a>
              <a href="/contact" className="hover:text-solar-green transition-all">Contact</a>
            </div>

            <button className="md:hidden text-solar-gold text-3xl">☰</button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="pt-24">
          {children}
        </main>

        {/* Floating WhatsApp Button - Updated Number */}
<a
  href="https://wa.me/+923311163765?text=Hello%20Mesol%20Solar,%20I'd%20like%20a%20free%20consultation"
  className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-xl hover:bg-green-600 transition-all z-50"
  target="_blank"
  rel="noopener noreferrer"
>
  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-8 h-8" />
</a>
      </body>
    </html>
  );
}