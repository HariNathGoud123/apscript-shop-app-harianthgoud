import React from 'react';
import { Link } from 'react-router-dom';
export default function ProductCard({product, onAdd}){
  return (
    <article className='card'>
      <div style={{position:'relative'}}>
        {product.badge && <div className='badge'>{product.badge}</div>}
        <div className='img-wrap'>
          <Link to={'/product/'+product.id}>
            <img src={product.img || product.image || '/assets/asset1.png'} alt={product.title} />
          </Link>
        </div>
      </div>
      <div className='meta'>
        <div className='title'>{product.title}</div>
        <div className='price'>₹ {product.price}</div>
        <div style={{marginTop:10}}>
          <button onClick={()=>onAdd && onAdd(product)} style={{padding:'8px 12px',borderRadius:6,border:'1px solid #ddd',cursor:'pointer'}}>Add to cart</button>
        </div>
      </div>
    </article>
  );
}