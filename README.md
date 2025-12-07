📊 Sales Dashboard – Full Stack Application

🔒 Disclaimer (Important)

This project is a demo version created to showcase my technical skills in full-stack development, including React, Node.js, Express, MySQL, API integration, and dashboard design.

The real production project I developed in my current employment cannot be shared publicly due to company confidentiality and data protection policies.
However, this demo fully represents the core architecture, development approach, code quality, and technical skills used in the real system.

A full-stack Sales Dashboard application built with:

React (Frontend)

Node.js + Express (Backend)

MySQL (Database)

Recharts for data visualization

Axios for API calls

Modern component-based architecture

This project demonstrates real-world skills in frontend UI development, API integration, data handling, and full-stack application structure.

🚀 Features
✅ Frontend (React)

Interactive sales chart (line or bar chart)

Sales table with rows from database

API integration using Axios

Component-based UI structure

Error handling & loading states

✅ Backend (Node + Express)

REST API endpoint: /api/sales

Fetches data from MySQL

CORS enabled to allow frontend connection

Clean and extendable architecture

✅ Database (MySQL)

Includes a sample dataset of sales records

Ready to import mock data for demonstration

Proper schema for real-world scenarios

🗂️ Folder Structure
sales-dashboard/
│
├── backend/
│   ├── server.js
│   ├── db.js (optional)
│   ├── package.json
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── api/
│   │   │   └── salesApi.js
│   │   └── components/
│   │       ├── SalesChart.js
│   │       └── SalesTable.js
│   ├── public/
│   ├── package.json
│   └── ...
│
└── README.md

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/YOUR_USERNAME/sales-dashboard.git
cd sales-dashboard

2️⃣ Backend Setup (Node + MySQL)
Install dependencies:
cd backend
npm install

Configure database (MySQL)

Create a database:

CREATE DATABASE sales_dashboard;


Create table:

CREATE TABLE sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_date DATE NOT NULL,
    customer_name VARCHAR(100),
    product_name VARCHAR(100),
    category VARCHAR(50),
    quantity INT,
    unit_price DECIMAL(10,2),
    total_amount DECIMAL(10,2)
);


Insert sample data:

INSERT INTO sales (order_date, customer_name, product_name, category, quantity, unit_price, total_amount)
VALUES 
('2025-01-05', 'Alice Johnson', 'Laptop', 'Electronics', 2, 1200.50, 2401.00),
('2025-01-08', 'Bob Smith', 'Smartphone', 'Electronics', 3, 600.00, 1800.00),
('2025-01-12', 'Charlie Lee', 'Office Chair', 'Furniture', 5, 150.00, 750.00),
('2025-02-02', 'Dana White', 'Desk Lamp', 'Furniture', 10, 30.00, 300.00),
('2025-02-15', 'Evan Green', 'Headphones', 'Electronics', 4, 80.00, 320.00),
('2025-03-01', 'Fiona Brown', 'Notebook', 'Stationery', 20, 5.00, 100.00),
('2025-03-10', 'George Black', 'Pen Set', 'Stationery', 50, 2.50, 125.00);

Start backend:
node server.js


Backend runs on:

http://localhost:5000

3️⃣ Frontend Setup (React)

Open new terminal:

cd frontend
npm install
npm start


Frontend runs on:

http://localhost:3000

🔗 API Endpoint
GET /api/sales

Returns:

[
  {
    "id": 1,
    "date": "2025-01-01",
    "amount": 150.00,
    "product": "Laptop"
  }
]

🖼️ Screenshots
<img width="1895" height="895" alt="image" src="https://github.com/user-attachments/assets/8aae8030-1b59-4f8f-b6fa-5a4e0713c63f" />

💡 Skills Demonstrated

Full-stack development

REST API design

SQL database integration

React components, hooks & props

Data visualization

Version control (Git/GitHub)

Environment setup and configuration

Handling async requests

🧑‍💻 Future Improvements

Add user authentication

Filters by date range, product, region

Export to CSV/PDF

Dashboard widgets

Admin panel

Deployment to cloud (AWS, Vercel, Render)

