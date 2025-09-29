import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Anna Lindberg",
    rating: 5,
    comment: "Fantastisk service och alltid färska produkter! Familjen som driver butiken är så trevliga och hjälpsamma.",
    location: "Lamberget"
  },
  {
    id: 2,
    name: "Erik Johansson",
    rating: 5,
    comment: "Bästa brödet i hela regionen! Hemleveransen fungerar perfekt och personalen är alltid vänlig.",
    location: "Centrum"
  },
  {
    id: 3,
    name: "Maria Andersson",
    rating: 5,
    comment: "Älskar att de fokuserar på lokala producenter. Kvaliteten på grönsakerna är enastående.",
    location: "Lamberget"
  },
  {
    id: 4,
    name: "Lars Petersson",
    rating: 4,
    comment: "Har handlat här i 15 år. Alltid bra kvalitet och rimliga priser. En riktig klassiker!",
    location: "Norra Stan"
  }
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? "text-[#f6e05e] fill-current"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="py-16 bg-gradient-to-br from-[#fdfcf9] to-[#f7fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#2d3748] mb-4">
            Vad Våra Kunder Säger
          </h2>
          <p className="text-xl text-[#718096] max-w-2xl mx-auto">
            Över 1000+ nöjda kunder som litar på vår kvalitet och service
          </p>
          <div className="flex items-center justify-center mt-6 space-x-2">
            <StarRating rating={5} />
            <span className="text-lg font-semibold text-[#2d3748] ml-2">4.9/5</span>
            <span className="text-[#718096]">(247 recensioner)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <Card key={review.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <StarRating rating={review.rating} />
                </div>
                <p className="text-[#718096] mb-4 leading-relaxed italic">
                  "{review.comment}"
                </p>
                <div>
                  <p className="font-semibold text-[#2d3748]">{review.name}</p>
                  <p className="text-sm text-[#718096]">{review.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-[#2b6cb0] mb-2">35+</div>
            <p className="text-[#718096]">År i branschen</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#68d391] mb-2">5000+</div>
            <p className="text-[#718096]">Nöjda kunder</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#f6e05e] mb-2">99%</div>
            <p className="text-[#718096]">Kundnöjdhet</p>
          </div>
        </div>
      </div>
    </section>
  );
}