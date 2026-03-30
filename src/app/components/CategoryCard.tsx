import { Link } from 'react-router';

interface CategoryCardProps {
  title: string;
  image: string;
  link: string;
}

export function CategoryCard({ title, image, link }: CategoryCardProps) {
  return (
    <Link to={link} className="group">
      <div className="relative overflow-hidden rounded-lg aspect-square bg-gray-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="text-white text-2xl md:text-3xl px-4 text-center">
            {title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
