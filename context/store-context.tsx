"use client";
import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { RitualFormulation, ConsultationBooking } from "@/lib/types";
import { api } from "@/lib/api-client";
import { useCustomer } from "./customer-context";
import { getBootstrapPromise } from "./customer-context";
import type { SupplyVariant } from "@/lib/commerce";
import { getVariants } from "@/lib/variants-client";
interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: "success" | "info" | "error";
}
export interface CartItem {
  variantId: string;
  variantTitle: string;
  supplyCode: string;
  priceMinor: string | null;
  currency: string;
  available: boolean;
  ritual: RitualFormulation;
  quantity: number;
}
interface CartSnapshot {
  id: string;
  version: number;
  items: CartItem[];
}
export interface RxUploadRecord {
  fileName: string;
  fileSize: number;
  uploadedAt: string;
}
interface Store {
  rituals: RitualFormulation[];
  siteConfig: any;
  savedRitualSlugs: string[];
  isSearchOpen: boolean;
  isCartOpen: boolean;
  isRxUploadModalOpen: boolean;
  selectedProductSlug: string | null;
  rxUploads: Record<string, RxUploadRecord>;
  toasts: ToastMessage[];
  consultationBookings: ConsultationBooking[];
  cartItems: CartItem[];
  cartCount: number;
  cartVersion: number;
  isHydrated: boolean;
  setIsSearchOpen: (v: boolean) => void;
  setIsCartOpen: (v: boolean) => void;
  setIsRxUploadModalOpen: (v: boolean) => void;
  setSelectedProductSlug: (slug: string | null) => void;
  attachRxFile: (slug: string, file: { fileName: string; fileSize: number }) => void;
  removeRxFile: (slug: string) => void;
  toggleSaveRitual: (slug: string) => void;
  isRitualSaved: (slug: string) => boolean;
  addConsultationBooking: (b: ConsultationBooking) => void;
  addToCart: (
    r: RitualFormulation,
    q?: number,
    supplyCode?: string,
  ) => Promise<boolean>;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, q: number) => void;
  clearCart: () => void;
  showToast: (t: string, d?: string, type?: ToastMessage["type"]) => void;
  removeToast: (id: string) => void;
  flushCart: () => Promise<void>;
  buyBag: () => Promise<void>;
}
const Context = createContext<Store | null>(null);
export function StoreProvider({
  children,
  initialRituals,
  siteConfig,
}: {
  children: React.ReactNode;
  initialRituals: RitualFormulation[];
  siteConfig: any;
}) {
  const { status, customer, beginPurchase } = useCustomer();
  const [savedRitualSlugs, setSaved] = useState<string[]>([]),
    [isSearchOpen, setIsSearchOpen] = useState(false),
    [isCartOpen, setIsCartOpen] = useState(false),
    [isRxUploadModalOpen, setIsRxUploadModalOpen] = useState(false),
    [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null),
    [rxUploads, setRxUploads] = useState<Record<string, RxUploadRecord>>({}),
    [toasts, setToasts] = useState<ToastMessage[]>([]),
    [consultationBookings, setBookings] = useState<ConsultationBooking[]>([]),
    [state, setState] = useState<CartSnapshot>({
      id: "",
      version: 0,
      items: [],
    }),
    [isHydrated, setHydrated] = useState(false);
  const current = useRef(state),
    queue = useRef<Promise<void>>(Promise.resolve()),
    epoch = useRef(0),
    toastCount = useRef(0);
  function accept(s: CartSnapshot) {
    current.current = s;
    setState(s);
  }
  const showToast = useCallback(function showToast(
    title: string,
    description?: string,
    type: ToastMessage["type"] = "success",
  ) {
    const id = "toast-" + ++toastCount.current;
    setToasts((t) => [...t, { id, title, description, type }]);
    setTimeout(() => setToasts((t) => t.filter((v) => v.id !== id)), 4000);
  }, []);
  const report = useCallback(
    (e: unknown) =>
      showToast(
        "Unable to save",
        e instanceof Error ? e.message : "Try again",
        "error",
      ),
    [showToast],
  );
  useEffect(() => {
    const generation = ++epoch.current;
    accept({ id: "", version: 0, items: [] });
    setSaved([]);
    setBookings([]);
    setIsCartOpen(false);
    setHydrated(false);
    if (status === "loading") return;

    // Try to use the bootstrap data that CustomerProvider already fetched
    const bootstrapPromise = getBootstrapPromise();
    if (bootstrapPromise) {
      // Reuse the same request — no extra network calls
      bootstrapPromise
        .then((data) => {
          if (epoch.current !== generation) return;
          if ((data.user?.userId || null) !== (customer?.userId || null))
            return;
          accept(data.cart);
          setSaved(data.savedRituals || []);
        })
        .catch(report)
        .finally(() => {
          if (epoch.current === generation) setHydrated(true);
        });
      return;
    }

    // Fallback: fetch cart and saved-rituals separately
    const cartPromise = api<CartSnapshot>("cart").then((v) => {
      if (epoch.current === generation) accept(v);
    });
    const savedPromise = api<string[]>("saved-rituals").then((v) => {
      if (epoch.current === generation) setSaved(v);
    });
    Promise.allSettled([cartPromise, savedPromise])
      .then((results) => {
        for (const r of results) {
          if (r.status === "rejected") report(r.reason);
        }
      })
      .finally(() => {
        if (epoch.current === generation) setHydrated(true);
      });
  }, [status, customer?.userId, report]);
  function mutate(fn: () => Promise<CartSnapshot>): Promise<boolean> {
    const generation = epoch.current;
    let success = false;
    const pending = queue.current
      .then(async () => {
        if (generation !== epoch.current)
          throw new Error("Your session changed. Please try again");
        const next = await fn();
        if (generation !== epoch.current) return;
        accept(next);
        success = true;
      })
      .catch(async (e) => {
        report(e);
        try {
          const fresh = await api<CartSnapshot>("cart");
          if (generation === epoch.current) accept(fresh);
        } catch {}
      });
    queue.current = pending;
    return pending.then(() => success);
  }
  async function addToCart(
    ritual: RitualFormulation,
    quantity = 1,
    supplyCode = "standard-30",
  ) {
    const operationId = crypto.randomUUID();
    const sourceCartId = current.current.id;
    const sourceGeneration = epoch.current;
    const success = await mutate(async () => {
      const variants = await getVariants(ritual.slug);
      if (sourceGeneration !== epoch.current)
        throw new Error("Your session changed. Please try again");
      const variant = variants.find((v) => v.supplyCode === supplyCode);
      if (!variant) throw new Error("This supply is unavailable");
      return api("cart/items/" + variant.id, "POST", {
        quantity,
        operationId,
        cartId: sourceCartId,
      });
    });
    if (success) {
      setIsCartOpen(true);
      showToast("Added to Cart", ritual.title);
    }
    return success;
  }
  const removeFromCart = (variantId: string) => {
    void mutate(() =>
      api("cart/items/" + variantId, "DELETE", {
        quantity: 0,
        cartId: current.current.id,
        expectedVersion: current.current.version,
        operationId: crypto.randomUUID(),
      }),
    );
  };
  const updateCartQuantity = (variantId: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(variantId);
    void mutate(() =>
      api("cart/items/" + variantId, "PUT", {
        quantity,
        cartId: current.current.id,
        expectedVersion: current.current.version,
        operationId: crypto.randomUUID(),
      }),
    );
  };
  const clearCart = () => {
    void mutate(() =>
      api("cart", "DELETE", {
        expectedVersion: current.current.version,
        cartId: current.current.id,
      }),
    );
  };
  const flushCart = useCallback(() => queue.current, []);
  async function buyBag() {
    await queue.current;
    const fresh = await api<CartSnapshot>("cart");
    accept(fresh);
    if (!fresh.items.length) throw new Error("Your bag is empty");
    await beginPurchase({ mode: "cart", cartVersion: fresh.version });
    setIsCartOpen(false);
  }
  async function toggleSaveRitual(slug: string) {
    try {
      const exists = savedRitualSlugs.includes(slug);
      await api("saved-rituals", exists ? "DELETE" : "POST", { slug });
      setSaved((v) => (exists ? v.filter((s) => s !== slug) : [...v, slug]));
      showToast(exists ? "Ritual removed" : "Ritual saved");
    } catch (e) {
      report(e);
    }
  }
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("twh_rx_uploads");
      if (saved) setRxUploads(JSON.parse(saved));
    } catch {}
  }, []);

  const attachRxFile = useCallback(
    (slug: string, file: { fileName: string; fileSize: number }) => {
      setRxUploads((prev) => {
        const next = {
          ...prev,
          [slug]: {
            fileName: file.fileName,
            fileSize: file.fileSize,
            uploadedAt: new Date().toISOString(),
          },
        };
        try {
          window.localStorage.setItem("twh_rx_uploads", JSON.stringify(next));
        } catch {}
        return next;
      });
      showToast("Prescription attached", file.fileName, "success");
    },
    [showToast],
  );

  const removeRxFile = useCallback((slug: string) => {
    setRxUploads((prev) => {
      const next = { ...prev };
      delete next[slug];
      try {
        window.localStorage.setItem("twh_rx_uploads", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return (
    <Context.Provider
      value={{
        rituals: initialRituals,
        siteConfig,
        savedRitualSlugs,
        isSearchOpen,
        isCartOpen,
        isRxUploadModalOpen,
        selectedProductSlug,
        rxUploads,
        toasts,
        consultationBookings,
        cartItems: state.items,
        cartCount: state.items.reduce((n, i) => n + i.quantity, 0),
        cartVersion: state.version,
        isHydrated,
        setIsSearchOpen,
        setIsCartOpen,
        setIsRxUploadModalOpen,
        setSelectedProductSlug,
        attachRxFile,
        removeRxFile,
        toggleSaveRitual,
        isRitualSaved: (slug) => savedRitualSlugs.includes(slug),
        addConsultationBooking: (b) => {
          setBookings((v) => [b, ...v]);
          showToast("Request received", "Our team will confirm availability.");
        },
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        showToast,
        removeToast: (id) => setToasts((v) => v.filter((t) => t.id !== id)),
        flushCart,
        buyBag,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useStore() {
  const value = useContext(Context);
  if (!value) throw new Error("StoreProvider required");
  return value;
}
