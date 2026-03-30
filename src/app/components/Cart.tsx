import { X, Minus, Plus, ShoppingBag, Truck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router';

export function Cart({ onClose }: { onClose: () => void }) {
  const { items, removeFromCart, updateQuantity, getSubtotal, getShipping, getTotal, getDiscount } = useCart();

  if (items.length === 0) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Košík</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="text-center py-12">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">Váš košík je prázdný</p>
            <button
              onClick={onClose}
              className="bg-[#E91E63] text-white px-6 py-2 rounded-full hover:bg-[#C2185B] transition"
            >
              Pokračovat v nákupu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white rounded-t-3xl sm:rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Košík ({items.length})</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {items.map((item) => {
              const imageUrl = item.product.image || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';
              
              return (
                <div key={item.cartItemId} className="flex gap-4 bg-gray-50 p-4 rounded-lg">
                  <div className="w-20 h-20 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';
                      }}
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{item.product.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">SKU: {item.product.sku}</p>
                    
                    {/* Zobrazení info o náfuku, pokud bylo vybráno */}
                    {item.product.inflationInfo && (
                      <div className="mb-2 text-xs bg-[#FCE4EC] text-[#E91E63] px-2 py-1 rounded inline-block">
                        {item.product.inflationInfo.type === 'air' && '🌬️ Náfuk vzduchem'}
                        {item.product.inflationInfo.type === 'helium' && '🎈 Náfuk héliem'}
                        {' - Odběr: '}
                        {item.product.inflationInfo.location === 'vinohrady' && 'Praha - Vinohrady'}
                        {item.product.inflationInfo.location === 'zizkov' && 'Praha - Žižkov'}
                        {item.product.inflationInfo.location === 'brno' && 'Brno - Centrum'}
                        {item.product.inflationInfo.location === 'bambule' && 'Bambule (libovolná pobočka)'}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-1 hover:bg-gray-200 rounded transition"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-1 hover:bg-gray-200 rounded transition"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="text-right">
                        {item.product.originalPrice && (
                          <div className="text-sm text-gray-400 line-through whitespace-nowrap">
                            {item.product.originalPrice * item.quantity} Kč
                          </div>
                        )}
                        <div className="font-bold text-[#E91E63] whitespace-nowrap">
                          {item.product.price * item.quantity} Kč
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.cartItemId)}
                    className="p-2 hover:bg-red-100 rounded-full transition self-start"
                  >
                    <X className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="border-t p-6 bg-gray-50">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Mezisoučet</span>
              <span>{getSubtotal()} Kč</span>
            </div>
            
            {getDiscount() > 0 && (
              <div className="flex justify-between text-green-600">
                <span className="flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Sleva
                </span>
                <span>-{getDiscount()} Kč</span>
              </div>
            )}
            
            <div className="flex justify-between text-gray-600">
              <span className="flex items-center gap-2">
                <Truck className="w-4 h-4" />
                Doprava
              </span>
              <span>{getShipping() === 0 ? 'ZDARMA' : `${getShipping()} Kč`}</span>
            </div>
            
            {getSubtotal() < 500 && getSubtotal() > 0 && (
              <p className="text-sm text-gray-500">
                Nakupte ještě za {500 - getSubtotal()} Kč a doprava bude ZDARMA!
              </p>
            )}
            
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
              <span>Celkem</span>
              <span className="text-[#E91E63]">{getTotal()} Kč</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 border-2 border-[#E91E63] text-[#E91E63] px-6 py-3 rounded-full hover:bg-[#FCE4EC] transition font-semibold"
            >
              Pokračovat v nákupu
            </button>
            <Link
              to="/checkout"
              onClick={onClose}
              className="flex-1 bg-[#E91E63] text-white px-6 py-3 rounded-full hover:bg-[#C2185B] transition font-semibold text-center"
            >
              Přejít k pokladně
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}