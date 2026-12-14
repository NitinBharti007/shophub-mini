export interface CartItem {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  stock: number;
  quantity: number;
}

export type AddCartItem = Omit<CartItem, "quantity">;

export interface CartState {
  items: CartItem[];
}

export interface CartActions {
  addItem: (item: AddCartItem) => void;
  removeItem: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  clearCart: () => void;
}

export type CartStore = CartState & CartActions;
