import { Separator } from "./ui/separator";
import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#2d3748] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Lambergets Livs</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Din lokala matbutik sedan 1987. Vi erbjuder kvalitetsprodukter 
              och personlig service till hela familjen.
            </p>
            <div className="flex space-x-4">
              <div className="bg-[#3182ce] p-2 rounded-lg hover:bg-[#2c5aa0] transition-colors cursor-pointer">
                <Facebook className="h-5 w-5" />
              </div>
              <div className="bg-[#3182ce] p-2 rounded-lg hover:bg-[#2c5aa0] transition-colors cursor-pointer">
                <Instagram className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Snabblänkar</h4>
            <ul className="space-y-2">
              <li><a href="#produkter" className="text-gray-300 hover:text-white transition-colors">Produkter</a></li>
              <li><a href="#kategorier" className="text-gray-300 hover:text-white transition-colors">Kategorier</a></li>
              <li><a href="#om-oss" className="text-gray-300 hover:text-white transition-colors">Om oss</a></li>
              <li><a href="#kontakt" className="text-gray-300 hover:text-white transition-colors">Kontakt</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Karriär</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Våra Tjänster</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Online Beställning</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Hemleverans</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Click & Collect</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Presentkort</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Kundklubb</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontaktinformation</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-[#3182ce] mr-3" />
                <div>
                  <p className="text-gray-300">Storgatan 42</p>
                  <p className="text-gray-300">582 46 Lamberget</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-[#3182ce] mr-3" />
                <p className="text-gray-300">013-123 45 67</p>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-[#3182ce] mr-3" />
                <p className="text-gray-300">info@lambergetslivs.se</p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-600" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © 2025 Lambergets Livs. Alla rättigheter förbehållna.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
              Integritetspolicy
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
              Allmänna villkor
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}