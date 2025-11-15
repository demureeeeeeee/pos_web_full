const express = require('express');
const router = express.Router();
const db = require('../db-pg');
const { v4: uuidv4 } = require('uuid');

router.get('/', async (req,res)=>{
  const r = await db.query('SELECT * FROM product ORDER BY name');
  res.json(r.rows);
});

router.post('/', async (req,res)=>{
  const { name, price, stock, supplier_id } = req.body;
  const id = uuidv4();
  await db.query('INSERT INTO product(id,name,price,stock,supplier_id) VALUES($1,$2,$3,$4,$5)', [id,name,price,stock,supplier_id]);
  res.json({ ok:true, id });
});

router.put('/:id', async (req,res)=>{
  const id = req.params.id;
  const { name, price, stock, promo_price } = req.body;
  await db.query('UPDATE product SET name=$1,price=$2,stock=$3,promo_price=$4 WHERE id=$5', [name,price,stock,promo_price,id]);
  res.json({ ok:true });
});

module.exports = router;
