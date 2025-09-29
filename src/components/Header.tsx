import { Button } from "./ui/button";
import { ShoppingCart, MapPin, Phone } from "lucide-react";

export function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-[#2b6cb0]">Lambergets Livs</h1>
              <p className="text-sm text-[#718096] -mt-1">Din lokala matbutik</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#produkter" className="text-[#2d3748] hover:text-[#2b6cb0] transition-colors">
              Produkter
            </a>
            <a href="#kategorier" className="text-[#2d3748] hover:text-[#2b6cb0] transition-colors">
              Kategorier
            </a>
            <a href="#om-oss" className="text-[#2d3748] hover:text-[#2b6cb0] transition-colors">
              Om oss
            </a>
            <a href="#kontakt" className="text-[#2d3748] hover:text-[#2b6cb0] transition-colors">
              Kontakt
            </a>
          </nav>

          {/* Contact info and CTA */}
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-4 text-sm text-[#718096]">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-1" />
                <span>013-123 45 67</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                <span>Lamberget</span>
              </div>
            </div>
            <Button className="bg-[#2b6cb0] hover:bg-[#2c5aa0] text-white">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Handla Online
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}