
"use client";

import { GetUserCart } from "@/CartActions/getUserCart.action";

import { createContext, useEffect, useState, ReactNode } from "react";


interface Product {
  count: number;
  [key: string]: number;
}

interface CartContextType {
  NumperOfItems: number;
  setNumperOfItems: (count: number) => void;
}

interface CartProviderProps {
  children: ReactNode;
}

export const CartContext = createContext<CartContextType>({
  NumperOfItems: 0,
  setNumperOfItems: () => { },
});

export default function CartContextProvider({ children }: CartProviderProps) {
  const [NumperOfItems, setNumperOfItems] = useState<number>(0);

  async function getLoggedUserCart() {

    const res = await GetUserCart();

    if (res.status === "success") {
      let sum = 0;

      const products: Product[] = res.data.products;

      products.forEach((prod) => {
        sum += prod?.count || 0;
      });

      setNumperOfItems(sum);
    } else {
      console.log(res);
    }


  }

  useEffect(() => {
    getLoggedUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ NumperOfItems, setNumperOfItems }}>
      {children}
    </CartContext.Provider>
  );
}
