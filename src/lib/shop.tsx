import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { productById, type Product } from "../data/catalog";

export interface BagLine {
  key: string;
  productId: string;
  color: string; // color name
  size: string;
  qty: number;
  unitPrice: number;
}

export interface Toast {
  id: number;
  message: string;
  tone: "success" | "info" | "error";
}

interface ShopState {
  bag: BagLine[];
  bagCount: number;
  subtotal: number;
  bagOpen: boolean;
  quickView: Product | null;
  sizeGuideOpen: boolean;
  toasts: Toast[];
  filterCategory: "all" | "tees" | "longsleeve" | "hoodies";
  setFilterCategory: (c: ShopState["filterCategory"]) => void;
  openBag: () => void;
  closeBag: () => void;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;
  openSizeGuide: () => void;
  closeSizeGuide: () => void;
  addToBag: (productId: string, color: string, size: string, qty: number, unitPrice: number) => void;
  removeLine: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clearBag: () => void;
  toast: (message: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: number) => void;
  shopSectionRef: React.RefObject<HTMLElement | null>;
  focusSearch: () => void;
}

const Ctx = createContext<ShopState | null>(null);
const STORAGE_KEY = "powder-hound:bag:v1";

function loadBag(): BagLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l: BagLine) =>
        l && productById(l.productId) && typeof l.color === "string" && typeof l.size === "string" &&
        Number.isFinite(l.qty) && l.qty > 0 && Number.isFinite(l.unitPrice)
    );
  } catch {
    return [];
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>(loadBag);
  const [bagOpen, setBagOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [filterCategory, setFilterCategory] = useState<ShopState["filterCategory"]>("all");
  const toastId = useRef(0);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const shopSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      /* storage is optional */
    }
  }, [bag]);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, tone: Toast["tone"] = "success") => {
      const id = ++toastId.current;
      setToasts((t) => [...t.slice(-2), { id, message, tone }]);
      window.setTimeout(() => dismissToast(id), 3400);
    },
    [dismissToast]
  );

  const addToBag = useCallback(
    (productId: string, color: string, size: string, qty: number, unitPrice: number) => {
      const key = `${productId}|${color}|${size}`;
      setBag((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) =>
            l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l
          );
        }
        return [...prev, { key, productId, color, size, qty, unitPrice }];
      });
    },
    []
  );

  const removeLine = useCallback((key: string) => {
    setBag((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setBag((prev) =>
      qty <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l))
    );
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  const bagCount = useMemo(() => bag.reduce((n, l) => n + l.qty, 0), [bag]);
  const subtotal = useMemo(() => bag.reduce((n, l) => n + l.qty * l.unitPrice, 0), [bag]);

  const openQuickView = useCallback((p: Product) => setQuickView(p), []);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  const focusSearch = useCallback(() => {
    shopSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => searchInputRef.current?.focus({ preventScroll: true }), 650);
  }, []);

  const value: ShopState = {
    bag,
    bagCount,
    subtotal,
    bagOpen,
    quickView,
    sizeGuideOpen,
    toasts,
    filterCategory,
    setFilterCategory,
    openBag: () => setBagOpen(true),
    closeBag: () => setBagOpen(false),
    openQuickView,
    closeQuickView,
    openSizeGuide: () => setSizeGuideOpen(true),
    closeSizeGuide: () => setSizeGuideOpen(false),
    addToBag,
    removeLine,
    setQty,
    clearBag,
    toast,
    dismissToast,
    shopSectionRef,
    focusSearch,
  };

  // expose search ref through a stable object
  (value as ShopState & { searchInputRef: React.RefObject<HTMLInputElement | null> }).searchInputRef =
    searchInputRef;

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShop() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx as ShopState & { searchInputRef: React.RefObject<HTMLInputElement | null> };
}

/* Lock body scroll while any overlay is open. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}
