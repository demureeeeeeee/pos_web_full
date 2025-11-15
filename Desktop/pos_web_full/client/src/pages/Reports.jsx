import React, { useEffect, useState } from 'react';
export default function Reports(){
  const [data,setData] = useState([]);
  useEffect(()=>{ fetch('/api/reports/sales/daily').then(r=>r.json()).then(setData); },[]);
  return (<div style={{padding:20}}><h2>Reports</h2><pre>{JSON.stringify(data,null,2)}</pre></div>);
}
