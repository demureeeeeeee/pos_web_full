const express = require('express');
const router = express.Router();
const db = require('../db-pg');

// simple sales report: total per day (last 30 days)
router.get('/sales/daily', async (req,res)=>{
  const r = await db.query("SELECT date::date as day, SUM(total) as total FROM sale GROUP BY day ORDER BY day DESC LIMIT 30");
  res.json(r.rows);
});

// member report
router.get('/members', async (req,res)=>{
  const r = await db.query('SELECT id, name, points FROM customer ORDER BY points DESC');
  res.json(r.rows);
});

module.exports = router;
