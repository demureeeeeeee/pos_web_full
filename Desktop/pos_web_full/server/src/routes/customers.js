const express = require('express');
const router = express.Router();
const db = require('../db-pg');
const { v4: uuidv4 } = require('uuid');

router.get('/', async (req,res)=>{
  const r = await db.query('SELECT * FROM customer ORDER BY name');
  res.json(r.rows);
});

router.post('/', async (req,res)=>{
  const { name, phone } = req.body;
  const id = uuidv4();
  await db.query('INSERT INTO customer(id,name,phone,points) VALUES($1,$2,$3,0)', [id,name,phone]);
  res.json({ ok:true, id });
});

module.exports = router;
