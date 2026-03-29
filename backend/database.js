const fs = require('fs');
const path = require('path');

const dbPath = path.resolve(__dirname, 'orders.json');

// Initialize orders.json if it doesn't exist
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify([]));
  console.log('Created orders.json database file.');
} else {
  console.log('Connected to orders.json database.');
}

const db = {
  getOrders: () => {
    try {
      const data = fs.readFileSync(dbPath, 'utf8');
      return JSON.parse(data);
    } catch (err) {
      console.error("Error reading orders:", err);
      return [];
    }
  },
  insertOrder: (order) => {
    try {
      const orders = db.getOrders();
      const newOrder = {
        id: orders.length > 0 ? orders[orders.length - 1].id + 1 : 1,
        ...order,
        createdAt: new Date().toISOString()
      };
      orders.push(newOrder);
      fs.writeFileSync(dbPath, JSON.stringify(orders, null, 2));
      return newOrder;
    } catch (err) {
      console.error("Error inserting order:", err);
      throw err;
    }
  }
};

module.exports = db;
