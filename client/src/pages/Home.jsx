import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";


function Home() {
    const [products, setProducts] = useState([])
    const navigate = useNavigate()
    const addToCart = async (productId) => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }
        try {
            const res = await fetch('/api/cart/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ productId })
            })
            const data = await res.json()
            alert(data.message)
        } catch (err) {
            alert('Server error')
        }
    }
    // const [products, setProducts] = useState([])
    const [status, setStatus] = useState('Loading products...')
    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setProducts(data.products)
                    setStatus('')
                } else {
                    setStatus('Failed to load products')
                }
            })
            .catch(() => setStatus('Server error'))
    }, [])
    if (status) return <p>{status}</p>
    return (
        <div className="page">
            <h2>Products</h2>
            <div style={styles.grid}>
                {products.map((p) => (
                    <div key={p._id} style={styles.card}>
                        {p.image && (
                            <img
                                src={`http://localhost:5000/uploads/${p.image}`}
                                alt={p.name}
                                style={styles.image}
                            />
                        )}
                        <h3>{p.name}</h3>
                        <p>{p.description}</p>
                        <p><b>₹{p.price}</b></p>
                        <button onClick={() => addToCart(p._id)} style={styles.button}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    )
}
const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        marginTop: '20px'
    },
    card: {
        background: '#fff',
        borderRadius: '8px',
        padding: '10px',
        boxShadow: '0 0 5px rgba(0,0,0,0.1)',
        textAlign: 'center'
    },
    image: {
        width: '100%',
        height: '200px',
        objectFit: 'cover',
        borderRadius: '8px'
    }
}
export default Home