import { Calendar, ArrowRight } from 'lucide-react';
import { BlogImage } from './BlogImage';

interface BlogCardProps {
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export function BlogCard({ title, excerpt, image, date, category }: BlogCardProps) {
  return (
    <article className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-100 mb-4">
        <BlogImage
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-[#E91E63] text-white px-3 py-1 rounded-full text-sm">
          {category}
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
        <Calendar className="w-4 h-4" />
        <span>{date}</span>
      </div>
      
      <h3 className="text-xl mb-2 group-hover:text-[#E91E63] transition">{title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-2">{excerpt}</p>
      
      <div className="flex items-center gap-2 text-[#E91E63] group-hover:gap-3 transition-all">
        <span>Číst více</span>
        <ArrowRight className="w-4 h-4" />
      </div>
    </article>
  );
}