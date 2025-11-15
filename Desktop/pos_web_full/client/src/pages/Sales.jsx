import React, { useEffect, useState } from 'react';
import { fetchProducts, createSale } from '../api';

export default function Sales(){
  const token = localStorage.getItem('token');
  const [products,setProducts] = useState([]);
  const [cart,setCart] = useState([]);

  useEffect(()=>{ fetchProducts(token).then(setProducts); },[]);

  function addToCart(p){
    const idx = cart.findIndex(c=>c.product_id===p.id);
    if(idx>=0){ const cp=[...cart]; cp[idx].qty++; setCart(cp); } else setCart([...cart, { product_id:p.id, name:p.name, qty:1, price:p.price }]);
  }

  function total(){ return cart.reduce((s,i)=>s+i.qty*i.price,0); }

  async function checkout(){
    const sale = { id: crypto.randomUUID(), employee_id: 'emp_admin', customer_id: null, date: new Date().toISOString(), total: total(), items: cart };
    const res = await createSale(token, { sale, payment: { method: 'CASH' } });
    if(res.ok){ alert('Sale done'); setCart([]); setProducts(await fetchProducts(token)); }
    else alert('Error');
  }

  return (
    <div style={{display:'flex',gap:20,padding:20}}>
      <div style={{width:400}}>
        <h3>Products</h3>
        {products.map(p=> (<div key={p.id} style={{border:'1px solid #ddd',padding:8,marginBottom:6}}>
          <div>{p.name} — NT${p.price} — stock:{p.stock}</div>
          <button onClick={()=>addToCart(p)}>Add</button>
        </div>))}
      </div>
      <div style={{width:400}}>
        <h3>Cart</h3>
        {cart.map((c,i)=> <div key={i}>{c.name} x{c.qty} — NT${c.price*c.qty}</div>)}
        <div>Total: NT${total()}</div>
        <button onClick={checkout}>Checkout (Cash)</button>
      </div>
    </div>
  );
}
