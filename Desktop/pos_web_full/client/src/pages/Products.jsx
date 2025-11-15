import React, { useEffect, useState } from 'react';
import { fetchProducts, createProduct } from '../api';

export default function Products(){
  const token = localStorage.getItem('token');
  const [products,setProducts] = useState([]);
  const [name,setName] = useState(''); const [price,setPrice] = useState(0); const [stock,setStock] = useState(0);

  useEffect(()=>{ fetchProducts(token).then(setProducts); },[]);

  async function handleAdd(){
    await createProduct(token, { name, price, stock });
    const arr = await fetchProducts(token);
    setProducts(arr);
    setName(''); setPrice(0); setStock(0);
  }

  return (
    <div style={{padding:20}}>
      <h2>Products</h2>
      <div>
        <input placeholder="name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="price" type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} />
        <input placeholder="stock" type="number" value={stock} onChange={e=>setStock(Number(e.target.value))} />
        <button onClick={handleAdd}>Add</button>
      </div>
      <div style={{marginTop:12}}>
        {products.map(p=> <div key={p.id} style={{border:'1px solid #ddd',padding:8,marginBottom:6}}>{p.name} — NT${p.price} — stock:{p.stock}</div>)}
      </div>
    </div>
  );
}
