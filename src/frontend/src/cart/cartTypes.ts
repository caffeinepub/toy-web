export interface CartItem {
  id: bigint;
  name: string;
  price: bigint;
  image: string;
  quantity: number;
}

export interface OrderSummary {
  items: CartItem[];
  subtotal: number;
  customerInfo: {
    name: string;
    email: string;
    address: string;
    city: string;
    zipCode: string;
  };
}
