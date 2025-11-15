import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar(){
  const [role, setRole] = useState(null);
  const nav = useNavigate();

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) return;
    try{
      const payload = JSON.parse(atob(token.split('.')[1]));
      setRole(payload.role);
    }catch(e){ setRole(null); }
  },[]);

  function handleLogout(){ localStorage.removeItem('token'); nav('/'); }

  return (
    <div style={{display:'flex',gap:12,padding:12,background:'#f3f3f3',alignItems:'center'}}>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/sales">Sales</Link>
      <Link to="/products">Products</Link>
      <Link to="/members">Members</Link>
      {role === 'manager' && (<><Link to="/promotions">Promotions</Link><Link to="/reports">Reports</Link></>)}
      <div style={{marginLeft:'auto'}}>Role: {role || '—'} <button onClick={handleLogout}>Logout</button></div>
    </div>
  );
}
