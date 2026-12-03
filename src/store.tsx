import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { findProduct, type Color, type Product, type Size } from './data/products';

export interface Line { slug: string; color: Color; size: Size; quantity: number }
export type Panel = 'bag' | 'search' | 'menu' | null;
export const lineKey = (line: Line) => [line.slug, line.color, line.size].join('/');
export const clampQuantity = (value: number) => Math.max(1, Math.min(99, Math.floor(value) || 1));

function isLine(value: unknown): value is Line {
  if (!value || typeof value !== 'object') return false;
  const line = value as Line;
  const product = findProduct(line.slug);
  return !!product && product.colors.includes(line.color) && product.sizes.includes(line.size)
    && Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= 99;
}
function isFavorite(value: unknown): value is string {
  return typeof value === 'string' && !!findProduct(value);
}

function useSaved<T>(key: string, valid: (value: unknown) => value is T) {
  const [list, setList] = useState<T[]>(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
      return Array.isArray(parsed) ? parsed.filter(valid) : [];
    } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch { /* Browser storage is optional. */ }
  }, [key, list]);
  return [list, setList] as const;
}

function useStoreValue() {
  const [bag, setBag] = useSaved('offline:bag:v1', isLine);
  const [favorites, setFavorites] = useSaved('offline:favorites:v1', isFavorite);
  const [panel, setPanel] = useState<Panel>(null);

  function add(product: Product, color: Color, size: Size, quantity: number) {
    const line = { slug: product.slug, color, size, quantity: clampQuantity(quantity) };
    if (!isLine(line)) return;
    setBag((previous) => {
      const match = previous.find((item) => lineKey(item) === lineKey(line));
      if (!match) return [...previous, line];
      return previous.map((item) => item === match
        ? { ...item, quantity: clampQuantity(item.quantity + line.quantity) } : item);
    });
  }
  function update(key: string, quantity: number) {
    setBag((previous) => previous.map((item) => lineKey(item) === key ? { ...item, quantity: clampQuantity(quantity) } : item));
  }
  function remove(key: string) {
    setBag((previous) => previous.filter((item) => lineKey(item) !== key));
  }
  function toggleFavorite(slug: string) {
    setFavorites((previous) => previous.includes(slug) ? previous.filter((item) => item !== slug) : [...previous, slug]);
  }

  const count = bag.reduce((total, line) => total + line.quantity, 0);
  const subtotal = bag.reduce((total, line) => total + (findProduct(line.slug)?.price ?? 0) * line.quantity, 0);
  return { bag, favorites, panel, setPanel, count, subtotal, add, update, remove, toggleFavorite, clear: () => setBag([]) };
}
const Store = createContext<ReturnType<typeof useStoreValue> | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  return <Store.Provider value={useStoreValue()}>{children}</Store.Provider>;
}
export function useStore() {
  const store = useContext(Store);
  if (!store) throw new Error('StoreProvider ausente.');
  return store;
}
