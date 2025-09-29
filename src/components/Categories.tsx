import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Färsk Frukt & Grönt",
    description: "Ekologiska produkter från lokala odlare",
    image: "https://images.unsplash.com/photo-1757332334667-d2e75d5816ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHByb2R1Y2UlMjB2ZWdldGFibGVzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU5MDczMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-[#68d391] to-[#48bb78]",
    items: "200+ produkter"
  },
  {
    id: 2,
    name: "Mejeri & Ägg",
    description: "Färska produkter från svenska gårdar",
    image: "https://images.unsplash.com/photo-1663566869071-6c926e373515?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMHByb2R1Y3RzJTIwbWlsayUyMGNoZWVzZXxlbnwxfHx8fDE3NTkwNDQwNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-[#bee3f8] to-[#90cdf4]",
    items: "150+ produkter"
  },
  {
    id: 3,
    name: "Bageri & Bröd",
    description: "Färskt bakat varje dag i egen verkstad",
    image: "https://images.unsplash.com/photo-1627308593341-d886acdc06a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYnJlYWQlMjBiYWtlcnl8ZW58MXx8fHwxNzU5MDQ4Nzg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-[#fef5e7] to-[#fed7aa]",
    items: "50+ produkter"
  },
  {
    id: 4,
    name: "Snacks & Godis",
    description: "Hälsosamma alternativ och klassiska favoriter",
    image: "https://images.unsplash.com/photo-1728148796290-1d7f31976845?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwc25hY2tzJTIwbnV0cyUyMGRyaWVkJTIwZnJ1aXR8ZW58MXx8fHwxNzU5MDczMzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-[#f093fb] to-[#f5576c]",
    items: "300+ produkter"
  }
];

export function Categories() {
  return (
    <section id="kategorier" className="py-16 bg-gradient-to-br from-[#fdfcf9] to-[#f7fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#2d3748] mb-4">
            Utforska Våra Kategorier
          </h2>
          <p className="text-xl text-[#718096] max-w-2xl mx-auto">
            Allt du behöver för ditt hem, organiserat och lättillgängligt
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-20 z-10`}></div>
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 z-20">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
                    <ArrowRight className="h-4 w-4 text-[#2b6cb0] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-[#2d3748] mb-2 group-hover:text-[#2b6cb0] transition-colors">
                  {category.name}
                </h3>
                <p className="text-[#718096] mb-3 leading-relaxed">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#2b6cb0]">
                    {category.items}
                  </span>
                  <span className="text-sm text-[#718096] group-hover:text-[#2b6cb0] transition-colors">
                    Utforska →
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}