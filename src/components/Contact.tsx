import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, Phone, Mail, Clock, Car, ShoppingCart } from "lucide-react";

export function Contact() {
  const storeHours = [
    { day: "Måndag - Fredag", hours: "07:00 - 20:00" },
    { day: "Lördag", hours: "08:00 - 18:00" },
    { day: "Söndag", hours: "10:00 - 16:00" }
  ];

  return (
    <section id="kontakt" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#2d3748] mb-4">
            Besök Oss eller Beställ Online
          </h2>
          <p className="text-xl text-[#718096] max-w-2xl mx-auto">
            Vi finns här för dig både i butik och online. Välj det som passar dig bäst!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Store Info */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <MapPin className="h-8 w-8 text-[#2b6cb0] mr-3" />
                <h3 className="text-xl font-bold text-[#2d3748]">Butiksinformation</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-[#2d3748]">Adress</p>
                  <p className="text-[#718096]">Storgatan 42</p>
                  <p className="text-[#718096]">582 46 Lamberget</p>
                </div>
                <div>
                  <p className="font-semibold text-[#2d3748]">Parkering</p>
                  <p className="text-[#718096]">Gratis parkering utanför butiken</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Phone className="h-8 w-8 text-[#68d391] mr-3" />
                <h3 className="text-xl font-bold text-[#2d3748]">Kontakta Oss</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-[#718096] mr-3" />
                  <div>
                    <p className="font-semibold text-[#2d3748]">013-123 45 67</p>
                    <p className="text-sm text-[#718096]">Vardagar 07:00-20:00</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-[#718096] mr-3" />
                  <div>
                    <p className="font-semibold text-[#2d3748]">info@lambergetslivs.se</p>
                    <p className="text-sm text-[#718096]">Svarar inom 24h</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Store Hours */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Clock className="h-8 w-8 text-[#f6e05e] mr-3" />
                <h3 className="text-xl font-bold text-[#2d3748]">Öppettider</h3>
              </div>
              <div className="space-y-3">
                {storeHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-[#2d3748] font-medium">{schedule.day}</span>
                    <span className="text-[#718096]">{schedule.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-[#bee3f8] rounded-lg">
                <p className="text-sm text-[#2d3748] font-medium">
                  Helger: Se vår hemsida för aktuella öppettider
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-[#2b6cb0] to-[#3182ce] rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Redo att börja handla?
          </h3>
          <p className="text-lg mb-8 opacity-90">
            Välj mellan online-beställning, click & collect eller besök oss i butik
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <Button size="lg" className="bg-white text-[#2b6cb0] hover:bg-gray-100">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Handla Online
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#2b6cb0]">
              <Car className="h-5 w-5 mr-2" />
              Click & Collect
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#2b6cb0]">
              <MapPin className="h-5 w-5 mr-2" />
              Vägbeskrivning
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}