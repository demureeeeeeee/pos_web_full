const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('../db-pg');

router.post('/login', async (req,res)=>{
  const { username, password } = req.body;
  try{
    const r = await db.query('SELECT * FROM employee WHERE username=$1',[username]);
    const user = r.rows[0];
    if(!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id:user.id, username:user.username, role:user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token });
  }catch(e){
    console.error(e); res.status(500).json({ error: e.message });
  }
});

router.get('/me', async (req,res)=>{
  const header = req.headers.authorization;
  if(!header) return res.status(401).json({ error: 'No token' });
  const token = header.split(' ')[1];
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const r = await db.query('SELECT id, username, role FROM employee WHERE id=$1',[payload.id]);
    res.json({ user: r.rows[0] });
  }catch(e){
    res.status(401).json({ error: 'Invalid token' });
  }
});

module.exports = router;
