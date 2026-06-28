"use client";
import { createContext, useContext, useReducer, ReactNode } from "react";
import { Product } from "@/types/product";
import { usePersistedReducer } from "@/hooks/use-persisted-reducer";

interface WishlistState {
  items: Product[];
}

type WishlistAction =
  | { type: "TOGGLE_ITEM"; product: Product }
  | { type: "CLEAR_WISHLIST" };

const wishlistReducer = (state: WishlistState, action: WishlistAction): WishlistState => {
  switch (action.type) {
    case "TOGGLE_ITEM": {
      const exists = state.items.find((i) => i.id === action.product.id);
      if (exists) {
        return { items: state.items.filter((i) => i.id !== action.product.id) };
      }
      return { items: [...state.items, action.product] };
    }
    case "CLEAR_WISHLIST":
      return { items: [] };
    default:
      return state;
  }
};

interface WishlistContextType {
  items: Product[];
  toggleItem: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  totalItems: number;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = usePersistedReducer(wishlistReducer, { items: [] }, "qiqi-wishlist");

  return (
    <WishlistContext.Provider
      value={{
        items: state.items,
        toggleItem: (product) => dispatch({ type: "TOGGLE_ITEM", product }),
        isWishlisted: (productId) => state.items.some((i) => i.id === productId),
        totalItems: state.items.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
}