import React, { useEffect, useState } from 'react';
import { me } from '../api';

export default function Dashboard(){
  const [user,setUser] = useState(null);
  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) return;
    me(token).then(res => { if(res.user) setUser(res.user); });
  },[]);
  return (
    <div style={{padding:20}}>
      <h2>Dashboard</h2>
      <div>Welcome, {user ? user.username + ' (' + user.role + ')' : '...'}</div>
    </div>
  );
}
