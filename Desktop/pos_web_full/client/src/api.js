const base = import.meta.env.VITE_API_BASE || '/api';

export async function login(username,password){
  const r = await fetch(base+'/auth/login',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ username, password })
  });
  return r.json();
}

export async function me(token){
  const r = await fetch(base+'/auth/me', { headers: { Authorization: 'Bearer '+token } });
  return r.json();
}

export async function fetchProducts(token){
  const r = await fetch(base+'/products', { headers: { Authorization: 'Bearer '+token } });
  return r.json();
}

export async function createProduct(token, payload){
  const r = await fetch(base+'/products', { method:'POST', headers: { Authorization:'Bearer '+token, 'Content-Type':'application/json' }, body: JSON.stringify(payload) });
  return r.json();
}

export async function createSale(token, salePayload){
  const r = await fetch(base+'/sales', { method:'POST', headers:{ Authorization:'Bearer '+token, 'Content-Type':'application/json' }, body: JSON.stringify(salePayload) });
  return r.json();
}

export async function fetchMembers(token){
  const r = await fetch(base+'/customers', { headers: { Authorization:'Bearer '+token } });
  return r.json();
}

export async function createMember(token, payload){
  const r = await fetch(base+'/customers', { method:'POST', headers:{ Authorization:'Bearer '+token, 'Content-Type':'application/json' }, body: JSON.stringify(payload) });
  return r.json();
}
