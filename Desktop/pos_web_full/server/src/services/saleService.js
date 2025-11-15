const db = require('../db-pg');
const { v4: uuidv4 } = require('uuid');

async function createSale(sale, paymentMethod){
  // sale: { id, employee_id, customer_id, date, total, items:[{product_id, qty, price}] }
  const client = await db.pool.connect();
  try{
    await client.query('BEGIN');
    await client.query('INSERT INTO sale(id,employee_id,customer_id,date,total) VALUES($1,$2,$3,$4,$5)', [sale.id, sale.employee_id, sale.customer_id, sale.date, sale.total]);
    for(const it of sale.items){
      await client.query('INSERT INTO sale_item(sale_id,product_id,qty,price) VALUES($1,$2,$3,$4)', [sale.id, it.product_id, it.qty, it.price]);
      await client.query('UPDATE product SET stock = stock - $1 WHERE id = $2', [it.qty, it.product_id]);
    }
    const payId = uuidv4();
    await client.query('INSERT INTO payment(id,sale_id,method,amount,date) VALUES($1,$2,$3,$4,$5)', [payId, sale.id, paymentMethod, sale.total, sale.date]);
    if(sale.customer_id){
      const points = Math.floor(Number(sale.total) / 10);
      await client.query('UPDATE customer SET points = points + $1 WHERE id = $2', [points, sale.customer_id]);
    }
    await client.query('COMMIT');
    return true;
  }catch(e){
    await client.query('ROLLBACK');
    throw e;
  }finally{
    client.release();
  }
}

module.exports = { createSale };
