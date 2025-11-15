const express = require('express');
const router = express.Router();
const { createSale } = require('../services/saleService');
const { v4: uuidv4 } = require('uuid');

router.post('/', async (req,res)=>{
  try{
    const { sale, payment } = req.body;
    // ensure id
    sale.id = sale.id || uuidv4();
    await createSale(sale, payment.method);
    res.json({ ok:true, saleId: sale.id });
  }catch(e){
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

router.get('/recent', async (req,res)=>{
  const db = require('../db-pg');
  const r = await db.query('SELECT * FROM sale ORDER BY date DESC LIMIT 20');
  res.json(r.rows);
});

module.exports = router;
