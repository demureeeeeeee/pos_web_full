import React, { useEffect, useState } from 'react';
import { fetchMembers, createMember } from '../api';

export default function Members(){
  const token = localStorage.getItem('token');
  const [members,setMembers] = useState([]);
  const [name,setName] = useState(''); const [phone,setPhone] = useState('');

  useEffect(()=>{ fetchMembers(token).then(setMembers); },[]);

  async function add(){
    await createMember(token, { name, phone });
    setMembers(await fetchMembers(token));
    setName(''); setPhone('');
  }

  return (
    <div style={{padding:20}}>
      <h2>Members</h2>
      <div><input placeholder="name" value={name} onChange={e=>setName(e.target.value)} /><input placeholder="phone" value={phone} onChange={e=>setPhone(e.target.value)} /><button onClick={add}>Add</button></div>
      <div style={{marginTop:12}}>{members.map(m=> <div key={m.id}>{m.name} — points: {m.points}</div>)}</div>
    </div>
  );
}
