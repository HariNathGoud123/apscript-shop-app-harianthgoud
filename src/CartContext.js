import React, {createContext, useState} from 'react';
export const CartContext = createContext();
export function CartProvider({children}){
  const [cart, setCart] = useState([]);
  function addToCart(product){
    setCart(prev => {
      const found = prev.find(p=>p.id===product.id);
      if(found) return prev.map(p=>p.id===product.id?{...p, qty:p.qty+1}:p);
      return [...prev, {...product, qty:1}];
    });
  }
  function removeFromCart(id){ setCart(prev=>prev.filter(p=>p.id!==id)); }
  function updateQty(id, qty){ setCart(prev=>prev.map(p=>p.id===id?{...p, qty}:p)); }
  return <CartContext.Provider value={{cart, addToCart, removeFromCart, updateQty}}>{children}</CartContext.Provider>;
}