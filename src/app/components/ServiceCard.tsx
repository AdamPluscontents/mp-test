import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: string;
  link?: string;
}

export function ServiceCard({ icon: Icon, title, description, image, link }: ServiceCardProps) {
  const CardContent = () => (
    <>
      {image && (
        <div className="h-56 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="w-14 h-14 bg-[#FCE4EC] rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#E91E63] transition-colors">
          <Icon className="w-7 h-7 text-[#E91E63] group-hover:text-white transition-colors" />
        </div>
        
        <h3 className="text-xl mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
        
        <div className="mt-4 text-[#E91E63] hover:text-[#C2185B] transition flex items-center gap-2">
          Zjistit více
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </>
  );

  if (link) {
    return (
      <Link to={link} className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 block">
        <CardContent />
      </Link>
    );
  }

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      <CardContent />
    </div>
  );
}