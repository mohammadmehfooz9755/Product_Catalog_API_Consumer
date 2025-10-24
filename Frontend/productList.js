// src/ProductList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/products'; // Backend API URL

function ProductList() {
    // 1. State for Data, Loading status, and Error
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 2. useEffect for Fetching Data on Component Mount
    useEffect(() => {
        // Define the async function inside useEffect
        const fetchProducts = async () => {
            try {
                setLoading(true); // Set loading to true before starting the fetch
                
                // Use Axios to make the GET request
                const response = await axios.get(API_URL);
                
                // Update state with the fetched data
                setProducts(response.data); 
                setError(null); // Clear any previous errors

            } catch (err) {
                // Handle network or API errors
                console.error("Error fetching data:", err);
                setError('Failed to fetch product data from the API.');
                
            } finally {
                // Set loading to false regardless of success or failure
                setLoading(false); 
            }
        };

        fetchProducts(); // Execute the fetch function

    }, []); // Empty dependency array ensures this runs ONLY ONCE (on mount)

    // 3. Conditional Rendering (Handling States)
    if (loading) {
        return <div style={styles.container}><h2 style={styles.loading}>Loading products...</h2></div>;
    }

    if (error) {
        return <div style={styles.container}><h2 style={styles.error}>Error: {error}</h2></div>;
    }

    // 4. Successful Data Display
    return (
        <div style={styles.container}>
            <h1 style={styles.header}>E-commerce Product Catalog</h1>
            <div style={styles.productList}>
                {products.map(product => (
                    <div key={product.id} style={styles.productCard}>
                        <h3 style={styles.productName}>{product.name}</h3>
                        <p style={styles.productPrice}>Price: ${product.price.toFixed(2)}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    container: {
        fontFamily: 'Arial, sans-serif',
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto',
    },
    header: {
        textAlign: 'center',
        color: '#333',
        borderBottom: '2px solid #eee',
        paddingBottom: '10px',
    },
    productList: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginTop: '20px',
    },
    productCard: {
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '15px',
        boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.1)',
        backgroundColor: '#fff',
    },
    productName: {
        fontSize: '1.2em',
        color: '#007bff',
        marginBottom: '5px',
    },
    productPrice: {
        fontWeight: 'bold',
        color: '#28a745',
    },
    loading: { color: '#007bff' },
    error: { color: 'red' },
};

export default ProductList;