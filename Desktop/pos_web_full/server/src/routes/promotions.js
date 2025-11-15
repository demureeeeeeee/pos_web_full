const express = require('express');
const router = express.Router();
const db = require('../db-pg');
const { v4: uuidv4 } = require('uuid');

// get all promotions
router.get('/', async (req,res)=>{
  const r = await db.query('SELECT * FROM promotion');
  res.json(r.rows);
});

// create promotion (manager only: check token)
router.post('/', async (req,res)=>{
  const { id, product_id, discount_rate, start_date, end_date } = req.body;
  const pid = id || uuidv4();
  await db.query('INSERT INTO promotion(id,product_id,discount_rate,start_date,end_date,active) VALUES($1,$2,$3,$4,$5,TRUE)', [pid,product_id,discount_rate,start_date,end_date]);
  res.json({ ok:true, id:pid });
});

module.exports = router;
