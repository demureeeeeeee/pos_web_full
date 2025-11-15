import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api';

export default function Login(){
  const [u,setU] = useState('admin');
  const [p,setP] = useState('admin');
  const nav = useNavigate();

  async function handle(){
    const res = await login(u,p);
    if(res.token){ localStorage.setItem('token', res.token); nav('/dashboard'); }
    else alert('Login failed');
  }

  return (
    <div style={{padding:20}}>
      <h2>POS Login</h2>
      <div><input value={u} onChange={e=>setU(e.target.value)} /></div>
      <div><input type="password" value={p} onChange={e=>setP(e.target.value)} /></div>
      <button onClick={handle}>Login</button>
    </div>
  );
}
