import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const featuredProducts = [
  {
    id: 1,
    name: "Ekologiskt Surdegsbröd",
    price: "42 kr",
    originalPrice: "49 kr",
    image: "https://images.unsplash.com/photo-1627308593341-d886acdc06a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYnJlYWQlMjBiYWtlcnl8ZW58MXx8fHwxNzU5MDQ4Nzg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Lokal Favorit",
    description: "Färskt bakat varje dag i vårt eget bageri"
  },
  {
    id: 2,
    name: "Säsongens Grönsaker",
    price: "89 kr/kg",
    image: "https://images.unsplash.com/photo-1757332334667-d2e75d5816ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHByb2R1Y2UlMjB2ZWdldGFibGVzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU5MDczMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Ekologisk",
    description: "Lokalt odlade grönsaker från närliggande gårdar"
  },
  {
    id: 3,
    name: "Hantverksmejeri Ost",
    price: "125 kr",
    image: "https://images.unsplash.com/photo-1663566869071-6c926e373515?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMHByb2R1Y3RzJTIwbWlsayUyMGNoZWVzZXxlbnwxfHx8fDE3NTkwNDQwNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Begränsat",
    description: "Exklusiv ost från lokalt mejeri"
  },
  {
    id: 4,
    name: "Nötmix Premium",
    price: "78 kr",
    originalPrice: "89 kr",
    image: "https://images.unsplash.com/photo-1728148796290-1d7f31976845?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwc25hY2tzJTIwbnV0cyUyMGRyaWVkJTIwZnJ1aXR8ZW58MXx8fHwxNzU5MDczMzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Erbjudande",
    description: "Rostade nötter och torkad frukt av högsta kvalitet"
  }
];

export function FeaturedProducts() {
  return (
    <section id="produkter" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#2d3748] mb-4">
            Veckans Utvalda Produkter
          </h2>
          <p className="text-xl text-[#718096] max-w-2xl mx-auto">
            Handplockat av våra experter - de bästa produkterna för din familj
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge 
                  className={`absolute top-3 left-3 ${
                    product.badge === 'Ekologisk' ? 'bg-[#68d391] text-white' :
                    product.badge === 'Begränsat' ? 'bg-[#f6e05e] text-[#2d3748]' :
                    product.badge === 'Erbjudande' ? 'bg-[#e53e3e] text-white' :
                    'bg-[#2b6cb0] text-white'
                  }`}
                >
                  {product.badge}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-[#2d3748] mb-2 group-hover:text-[#2b6cb0] transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-[#718096] mb-3">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-[#2d3748]">
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-[#718096] line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}