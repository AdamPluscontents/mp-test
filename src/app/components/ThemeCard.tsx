import { Link } from 'react-router';
import { ArrowRight, Star } from 'lucide-react';

interface ThemeCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  color?: string;
  featured?: boolean;
}

export function ThemeCard({ title, description, image, link, color = '#E91E63', featured = false }: ThemeCardProps) {
  return (
    <Link to={link} className="group block">
      <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-gray-100">
        {featured && (
          <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
            <Star className="w-3.5 h-3.5 fill-white" />
            NOVINKA
          </div>
        )}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl mb-2">{title}</h3>
          <p className="text-white/90 mb-4 text-sm">{description}</p>
          <div 
            className="inline-flex items-center gap-2 text-sm group-hover:gap-3 transition-all"
            style={{ color: featured ? '#FFD700' : color }}
          >
            Prozkoumat téma
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}