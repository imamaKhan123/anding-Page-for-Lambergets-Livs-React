import { Button } from "./ui/button";
import { ShoppingCart, MapPin, Truck } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#fdfcf9] via-[#fef5e7] to-[#bee3f8] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#2d3748] mb-6">
              Välkommen till{" "}
              <span className="text-[#2b6cb0]">Lambergets Livs</span>
            </h1>
            <p className="text-xl text-[#718096] mb-8 leading-relaxed">
              Din lokala matbutik i hjärtat av Lamberget. Vi erbjuder färska produkter, 
              kvalitetsvaror och personlig service sedan 1987.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="bg-[#2b6cb0] hover:bg-[#2c5aa0] text-white">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Handla Online
              </Button>
              <Button size="lg" variant="outline" className="border-[#2b6cb0] text-[#2b6cb0] hover:bg-[#2b6cb0] hover:text-white">
                <MapPin className="h-5 w-5 mr-2" />
                Besök Butiken
              </Button>
            </div>

            {/* Service options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center bg-white rounded-lg p-4 shadow-sm">
                <ShoppingCart className="h-8 w-8 text-[#2b6cb0] mr-3" />
                <div>
                  <h3 className="font-semibold text-[#2d3748]">Online Beställning</h3>
                  <p className="text-sm text-[#718096]">Beställ hem till dörren</p>
                </div>
              </div>
              <div className="flex items-center bg-white rounded-lg p-4 shadow-sm">
                <Truck className="h-8 w-8 text-[#68d391] mr-3" />
                <div>
                  <h3 className="font-semibold text-[#2d3748]">Hemleverans</h3>
                  <p className="text-sm text-[#718096]">Samma dag leverans</p>
                </div>
              </div>
              <div className="flex items-center bg-white rounded-lg p-4 shadow-sm">
                <MapPin className="h-8 w-8 text-[#f6e05e] mr-3" />
                <div>
                  <h3 className="font-semibold text-[#2d3748]">Click & Collect</h3>
                  <p className="text-sm text-[#718096]">Hämta i butik</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-[#2b6cb0] rounded-2xl transform rotate-3"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1631367771698-606007aecd52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwZ3JvY2VyeSUyMHN0b3JlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU5MDczMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Lambergets Livs butiksinredning"
                className="relative z-10 w-full h-[400px] lg:h-[500px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}