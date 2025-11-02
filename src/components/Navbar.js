import React, {useContext} from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../CartContext';

export default function Navbar(){
  const {cart} = useContext(CartContext);
  const count = cart.reduce((s,p)=>s+p.qty,0);
  return (
    <header className='header'>
      <div className='container inner'>
        <div className='logo'>APSCRIPT</div>
        <nav className='nav'>
          <Link to='/'>SHOP</Link>
          <Link to='/'>STORIES</Link>
          <Link to='/cart'>CART {count>0 && <span style={{background:'#e91e63',color:'#fff',padding:'4px 8px',borderRadius:12,marginLeft:8,fontSize:12}}>{count}</span>}</Link>
        </nav>
      </div>
    </header>
  );
}