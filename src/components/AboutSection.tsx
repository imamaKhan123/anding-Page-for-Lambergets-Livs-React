import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Users, Leaf, Award } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Familjeföretag",
    description: "Drivet av samma familj sedan 1987 med kärlek för kvalitet"
  },
  {
    icon: Users,
    title: "Lokal Service",
    description: "Personlig service och djup kunskap om våra kunders behov"
  },
  {
    icon: Leaf,
    title: "Hållbarhet",
    description: "Miljötänk i varje val - från leverantörer till förpackning"
  },
  {
    icon: Award,
    title: "Kvalitetsgaranti",
    description: "Vi står bakom varje produkt och erbjuder full tillfredsställelse"
  }
];

export function AboutSection() {
  return (
    <section id="om-oss" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-[#68d391] rounded-2xl transform -rotate-3"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1686342995989-a779f241d779?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2VkaXNoJTIwZm9yZXN0JTIwbmF0dXJlJTIwYmx1ZXxlbnwxfHx8fDE3NTkwNzMzNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Lambergets naturliga miljö"
                className="relative z-10 w-full h-[400px] lg:h-[500px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2d3748] mb-6">
              Mer än bara en matbutik - vi är en del av{" "}
              <span className="text-[#2b6cb0]">samhället</span>
            </h2>
            <p className="text-lg text-[#718096] mb-8 leading-relaxed">
              I över 35 år har Lambergets Livs varit hjärtat i vårt samhälle. 
              Vi tror på personlig service, kvalitetsprodukter och att stödja lokala 
              producenter och leverantörer.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-[#bee3f8] p-3 rounded-lg">
                        <feature.icon className="h-6 w-6 text-[#2b6cb0]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#2d3748] mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-[#718096] leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}