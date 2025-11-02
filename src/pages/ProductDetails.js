import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { CartContext } from '../CartContext';

export default function ProductDetails(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useContext(CartContext);

  useEffect(()=>{
    setLoading(true);
    axios.get('https://fakestoreapi.com/products/'+id)
      .then(res=>{
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err=>{
        setError('Could not load product.');
        setLoading(false);
      });
  },[id]);

  if(loading) return <div className='loading'>Loading... ⏳</div>;
  if(error) return <div className='error'>{error}</div>;
  if(!product) return null;

  return (
    <main className='container' style={{paddingTop:20}}>
      <div style={{display:'flex',gap:24,alignItems:'flex-start'}}>
        <div style={{flex:'0 0 420px',border:'1px solid #f3f3f3',borderRadius:6,overflow:'hidden'}}>
          <img src={product.image} alt={product.title} style={{width:'100%',height:420,objectFit:'contain'}} />
        </div>
        <div style={{flex:1}}>
          <h2 style={{marginTop:0,fontSize:22}}>{product.title}</h2>
          <p style={{color:'#6e6e6e'}}>{product.description}</p>
          <div style={{fontWeight:900,fontSize:22,marginTop:12}}>₹ {product.price}</div>
          <div style={{marginTop:12}}>
            <button onClick={()=>addToCart({id:product.id,title:product.title,price:product.price,img:product.image})} style={{padding:'10px 14px',borderRadius:6}}>Add to cart</button>
          </div>
        </div>
      </div>
    </main>
  );
}