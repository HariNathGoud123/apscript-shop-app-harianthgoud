import React, {useContext} from 'react';
import { CartContext } from '../CartContext';
import { Link } from 'react-router-dom';

export default function CartPage(){
  const {cart, removeFromCart, updateQty} = useContext(CartContext);
  const total = cart.reduce((s,p)=>s + p.price * p.qty, 0).toFixed(2);
  return (
    <main className='container'>
      <h1>Cart</h1>
      {cart.length===0 && <div style={{padding:20}}>Your cart is empty. <Link to='/'>Go shopping</Link></div>}
      {cart.map(item=>(
        <div key={item.id} style={{display:'flex',alignItems:'center',gap:12,borderBottom:'1px solid #eee',padding:'12px 0'}}>
          <div style={{flex:'0 0 100px'}}><img src={item.img||'/assets/asset1.png'} alt={item.title} style={{width:100}}/></div>
          <div style={{flex:1}}>
            <div style={{fontWeight:800}}>{item.title}</div>
            <div>Price: ₹ {item.price}</div>
            <div style={{marginTop:8}}>
              Qty: <input type='number' value={item.qty} min={1} onChange={e=>updateQty(item.id, Number(e.target.value))} style={{width:60}} />
            </div>
          </div>
          <div>
            <button onClick={()=>removeFromCart(item.id)} style={{padding:'6px 10px'}}>Remove</button>
          </div>
        </div>
      ))}
      {cart.length>0 && <div style={{textAlign:'right',marginTop:12,fontWeight:800}}>Total: ₹ {total}</div>}
    </main>
  );
}