const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/orders', (req, res) => {
  const { customerName, customerPhone, customerAddress, items, totalAmount, transactionId, paymentMethod } = req.body;
  
  try {
    const newOrder = db.insertOrder({
      customerName, 
      customerPhone, 
      customerAddress, 
      items, 
      totalAmount, 
      transactionId: transactionId || null, 
      paymentMethod: paymentMethod || 'Cash'
    });
    res.status(201).json({ 
      message: "Order placed successfully!", 
      orderId: newOrder.id 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save order." });
  }
});

app.get('/api/orders', (req, res) => {
  res.json(db.getOrders());
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Castle Food Backend running on http://localhost:${PORT}`);
});
