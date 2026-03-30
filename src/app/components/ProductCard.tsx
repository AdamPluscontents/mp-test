import { Link } from 'react-router';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category?: string;
  rating?: number;
  reviews?: number;
  inStock?: boolean;
  sale?: boolean;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ 
  id,
  name, 
  price, 
  originalPrice,
  image, 
  category,
  rating = 5,
  reviews = 0,
  inStock = true,
  sale = false,
  viewMode = 'grid'
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Vytvoříme objekt produktu pro košík
    const product = {
      id,
      name,
      price,
      originalPrice,
      image,
      category: category || '',
      rating,
      reviews,
      inStock,
      images: [image],
      sku: `PROD-${id}`, // Vygenerujeme SKU pokud není k dispozici
      description: '',
      features: [],
      specifications: {},
      shipping: {
        freeFrom: 500,
        deliveryTime: '1-3 pracovní dny',
        price: 79,
      },
    };
    
    addToCart(product, 1);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden flex">
        <Link to={`/product/${id}`} className="w-48 flex-shrink-0">
          <div className="relative h-48">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
            {sale && (
              <span className="absolute top-3 left-3 bg-[#E91E63] text-white px-3 py-1 rounded-full text-xs">
                Sleva
              </span>
            )}
            {!inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm">
                  Není skladem
                </span>
              </div>
            )}
          </div>
        </Link>

        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            {category && (
              <span className="text-xs text-gray-500 mb-2 block">{category}</span>
            )}
            <Link to={`/product/${id}`}>
              <h3 className="text-lg mb-2 hover:text-[#E91E63] transition">{name}</h3>
            </Link>
            
            {rating && (
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(rating)
                          ? 'text-[#E91E63] fill-[#E91E63]'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">({reviews})</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl text-[#E91E63]">{price} Kč</span>
              {originalPrice && (
                <span className="text-sm text-gray-400 line-through">{originalPrice} Kč</span>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="p-2 rounded-full hover:bg-[#FCE4EC] transition"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isFavorite ? 'text-[#E91E63] fill-[#E91E63]' : 'text-gray-400'
                  }`}
                />
              </button>
              <button 
                className="bg-[#E91E63] text-white px-6 py-2 rounded-full hover:bg-[#C2185B] transition flex items-center gap-2"
                disabled={!inStock}
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-4 h-4" />
                {addedToCart ? 'Přidáno!' : 'Do košíku'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
      <Link to={`/product/${id}`} className="block relative overflow-hidden aspect-square bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {sale && (
          <span className="absolute top-3 left-3 bg-[#E91E63] text-white px-3 py-1 rounded-full text-xs">
            Sleva
          </span>
        )}
        {!inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm">
              Není skladem
            </span>
          </div>
        )}
        
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:scale-110"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? 'text-[#E91E63] fill-[#E91E63]' : 'text-gray-400'
            }`}
          />
        </button>
      </Link>

      <div className="p-4">
        {category && (
          <span className="text-xs text-gray-500 mb-1 block">{category}</span>
        )}
        <Link to={`/product/${id}`}>
          <h3 className="text-gray-900 mb-2 line-clamp-2 group-hover:text-[#E91E63] transition min-h-[3rem]">
            {name}
          </h3>
        </Link>
        
        {rating && (
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(rating)
                      ? 'text-[#E91E63] fill-[#E91E63]'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({reviews})</span>
          </div>
        )}

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-xl text-[#E91E63]">{price} Kč</span>
          {originalPrice && (
            <span className="text-sm text-gray-400 line-through">{originalPrice} Kč</span>
          )}
        </div>

        <button 
          className="w-full bg-[#E91E63] text-white py-2 rounded-full hover:bg-[#C2185B] transition flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
          disabled={!inStock}
          onClick={handleAddToCart}
        >
          <ShoppingCart className="w-4 h-4" />
          {addedToCart ? 'Přidáno!' : (inStock ? 'Do košíku' : 'Nedostupné')}
        </button>
      </div>
    </div>
  );
}