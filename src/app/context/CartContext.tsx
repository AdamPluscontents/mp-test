import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  cartItemId: string; // Unikátní ID pro každou položku v košíku
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
  getShipping: () => number;
  getTotal: () => number;
  getDiscount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Dynamic import to avoid circular dependencies
      import('../data/products').then(({ getProductById }) => {
        try {
          const saved = localStorage.getItem('cart');
          if (saved) {
            const parsed = JSON.parse(saved);
            // Obnovíme produkty z databáze, aby měly aktuální blob URLs
            const restoredItems = parsed.map((item: any) => {
              // Pokud existuje produkt v databázi, použijeme jeho aktuální data (včetně obrázků)
              const freshProduct = getProductById(item.product.id);
              
              if (freshProduct) {
                // Mergujeme s uloženými daty (kvůli inflationInfo a dalším modifikacím)
                return {
                  ...item,
                  product: {
                    ...freshProduct,
                    // Zachováme inflationInfo pokud existuje
                    inflationInfo: item.product.inflationInfo || freshProduct.inflationInfo,
                  },
                  cartItemId: item.cartItemId || Math.random().toString(36).substr(2, 9)
                };
              }
              
              // Pokud produkt neexistuje v databázi, použijeme uložený produkt
              return {
                ...item,
                cartItemId: item.cartItemId || Math.random().toString(36).substr(2, 9)
              };
            });
            
            setItems(restoredItems);
          }
        } catch (e) {
          console.error('Error loading cart from localStorage:', e);
          // Pokud je problém s parsováním, vymažeme localStorage
          localStorage.removeItem('cart');
        }
        setIsInitialized(true);
      }).catch((error) => {
        console.error('Error importing products:', error);
        setIsInitialized(true);
      });
    } else {
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage whenever items change (only after initialization)
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('cart', JSON.stringify(items));
    }
  }, [items, isInitialized]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setItems((currentItems) => {
      // Pro produkty s náfukem kontrolujeme i typ náfuku a lokaci
      const existingItem = currentItems.find((item) => {
        if (item.product.id !== product.id) return false;
        
        // Pokud jeden má náfuk a druhý ne, jsou to různé položky
        if (!!item.product.inflationInfo !== !!product.inflationInfo) return false;
        
        // Pokud oba mají náfuk, musí se shodovat typ a lokace
        if (item.product.inflationInfo && product.inflationInfo) {
          return (
            item.product.inflationInfo.type === product.inflationInfo.type &&
            item.product.inflationInfo.location === product.inflationInfo.location
          );
        }
        
        // Pokud oba nemají náfuk, je to stejný produkt
        return true;
      });
      
      if (existingItem) {
        // Update quantity if item already exists
        return currentItems.map((item) => {
          // Stejná kontrola jako výše
          if (item.product.id !== product.id) return item;
          
          if (!!item.product.inflationInfo !== !!product.inflationInfo) return item;
          
          if (item.product.inflationInfo && product.inflationInfo) {
            const matches = (
              item.product.inflationInfo.type === product.inflationInfo.type &&
              item.product.inflationInfo.location === product.inflationInfo.location
            );
            if (matches) {
              return { ...item, quantity: item.quantity + quantity };
            }
          } else if (!item.product.inflationInfo && !product.inflationInfo) {
            return { ...item, quantity: item.quantity + quantity };
          }
          
          return item;
        });
      } else {
        // Add new item
        return [...currentItems, { product, quantity, cartItemId: Math.random().toString(36).substr(2, 9) }];
      }
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getItemCount = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getSubtotal = () => {
    return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getShipping = () => {
    const subtotal = getSubtotal();
    // Free shipping over 500 Kč
    if (subtotal >= 500 || items.length === 0) {
      return 0;
    }
    return 79;
  };

  const getDiscount = () => {
    // Calculate discount based on original prices
    return items.reduce((total, item) => {
      const originalPrice = item.product.originalPrice || item.product.price;
      const discount = (originalPrice - item.product.price) * item.quantity;
      return total + discount;
    }, 0);
  };

  const getTotal = () => {
    return getSubtotal() + getShipping();
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemCount,
        getSubtotal,
        getShipping,
        getTotal,
        getDiscount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}