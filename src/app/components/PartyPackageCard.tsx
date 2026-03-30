import { Check, Sparkles } from 'lucide-react';

interface PartyPackageCardProps {
  name: string;
  price: number;
  description: string;
  image: string;
  features: string[];
  popular?: boolean;
}

export function PartyPackageCard({ 
  name, 
  price, 
  description, 
  image, 
  features,
  popular = false 
}: PartyPackageCardProps) {
  return (
    <div className={`relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${popular ? 'ring-2 ring-[#E91E63]' : ''}`}>
      {popular && (
        <div className="absolute top-4 right-4 z-10 bg-[#E91E63] text-white px-4 py-1 rounded-full text-sm flex items-center gap-1">
          <Sparkles className="w-4 h-4" />
          Nejoblíbenější
        </div>
      )}
      
      <div className="h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6">
        <h3 className="text-2xl mb-2">{name}</h3>
        <p className="text-gray-600 mb-4 text-sm">{description}</p>
        
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-4xl text-[#E91E63]">{price} Kč</span>
          <span className="text-gray-500">/ balíček</span>
        </div>

        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-[#E91E63] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <button className="w-full bg-[#E91E63] text-white py-3 rounded-full hover:bg-[#C2185B] transition">
          Objednat balíček
        </button>
      </div>
    </div>
  );
}
