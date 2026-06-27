import { Product } from "./product";

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: "ADD_ITEM"; product: Product; size: string }
  | { type: "REMOVE_ITEM"; productId: string; size: string }
  | { type: "INCREMENT"; productId: string; size: string }
  | { type: "DECREMENT"; productId: string; size: string }
  | { type: "CLEAR_CART" };
