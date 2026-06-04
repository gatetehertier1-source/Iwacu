import { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  category: string;
  weight: number;
  qty: number;
  img: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  getCount: () => number;
  getTotal: () => number;
}

const CART_KEY = 'iwacu_cart';

const CartContext = createContext<CartContextType>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  updateQty: () => {},
  clearCart: () => {},
  getCount: () => 0,
  getTotal: () => 0,
});

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const data = localStorage.getItem(CART_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const save = (newItems: CartItem[]) => {
    setItems(newItems);
    localStorage.setItem(CART_KEY, JSON.stringify(newItems));
  };

  const addItem = (product: Omit<CartItem, 'qty'>) => {
    const current = [...items];
    const existing = current.find(i => i.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      current.push({ ...product, qty: 1 });
    }
    save(current);
  };

  const removeItem = (id: string) => {
    save(items.filter(i => i.id !== id));
  };

  const updateQty = (id: string, qty: number) => {
    if (qty < 1) {
      removeItem(id);
      return;
    }
    const current = [...items];
    const item = current.find(i => i.id === id);
    if (item) {
      item.qty = qty;
    }
    save(current);
  };

  const clearCart = () => {
    localStorage.removeItem(CART_KEY);
    setItems([]);
  };

  const getCount = () => items.reduce((sum, i) => sum + i.qty, 0);
  const getTotal = () => items.reduce((sum, i) => sum + (i.price * i.qty), 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, getCount, getTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
