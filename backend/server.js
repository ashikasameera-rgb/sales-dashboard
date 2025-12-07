const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: 'Pakaya@123##', 
  database: 'sales_dashboard' 
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL database');
});

// API endpoint to fetch sales data
app.get('/api/sales', (req, res) => {
  db.query('SELECT * FROM sales', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));