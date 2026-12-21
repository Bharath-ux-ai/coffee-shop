import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { getLenis } from '../utils/smoothScroll';

export interface BagItem {
  key: string;
  id: string;
  name: string;
  numericPrice: number;
  image: string;
  quantity: number;
  tempOption?: 'Hot' | 'Iced';
  milkOption?: 'Whole Milk' | 'Oat Milk';
}

interface AddItemInput {
  id: string;
  name: string;
  numericPrice: number;
  image: string;
  tempOption?: 'Hot' | 'Iced';
  milkOption?: 'Whole Milk' | 'Oat Milk';
}

interface CartContextValue {
  items: BagItem[];
  totalCount: number;
  subtotal: number;
  isCartOpen: boolean;
  isReserveOpen: boolean;
  toastMessage: string | null;
  openCart: () => void;
  closeCart: () => void;
  openReserve: () => void;
  closeReserve: () => void;
  addItem: (item: AddItemInput) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  showToast: (message: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    if (isCartOpen || isReserveOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isCartOpen, isReserveOpen]);

  const addItem = useCallback(
    (input: AddItemInput) => {
      const key = `${input.id}__${input.tempOption || 'std'}__${input.milkOption || 'std'}`;
      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
        }
        return [...prev, { ...input, key, quantity: 1 }];
      });
      showToast(`Added ${input.name} to your tasting bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.numericPrice * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        isCartOpen,
        isReserveOpen,
        toastMessage,
        openCart: () => {
          setIsReserveOpen(false);
          setIsCartOpen(true);
        },
        closeCart: () => setIsCartOpen(false),
        openReserve: () => {
          setIsCartOpen(false);
          setIsReserveOpen(true);
        },
        closeReserve: () => setIsReserveOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
