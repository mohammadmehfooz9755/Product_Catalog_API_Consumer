// product-api/server.js
const express = require('express');
const cors = require('cors'); // Required for cross-origin requests
const app = express();
const PORT = 5000; // API will run on port 5000

// Sample data to be sent to the frontend
const mockProducts = [
    { id: 1, name: 'Wireless Mouse', price: 25.99 },
    { id: 2, name: 'Mechanical Keyboard', price: 75.50 },
    { id: 3, name: '4K Monitor', price: 349.00 },
    { id: 4, name: 'Webcam 1080p', price: 45.99 },
];

// --- Middleware ---
// 1. CORS: Allow requests from the React frontend (running on default port 3000)
// For development, we allow all origins.
app.use(cors({ origin: 'http://localhost:3000' })); 
app.use(express.json());

// --- API Endpoint ---
app.get('/api/products', (req, res) => {
    console.log('Request received for /api/products');
    
    // Simulate a network delay (optional, but good for testing loading states)
    setTimeout(() => {
        // Return the product data with a 200 status code
        res.status(200).json(mockProducts);
    }, 1500); // 1.5 second delay
});

// Start the server
app.listen(PORT, () => {
    console.log(`✅ Backend API running at http://localhost:${PORT}`);
});