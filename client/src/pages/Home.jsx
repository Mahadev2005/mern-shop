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
        <div className='' style={styles.homebg}>
            <h2 style={styles.head} className='d-flex justify-content-center text-white'>These Are Our Products</h2>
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
    body: {
        margin: '0px',
        padding: '0px'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '30px',
        marginTop: '20px'
    },
    homebg: {
        backgroundColor: '#000000ff',
        paddingBottom: '30px',
        paddingLeft: '80px',
        marginLeft: '-20px',
        marginTop: '-20px',
        marginRight: '-20px'
        
    },
    head: {
        paddingLeft: '0px',
        paddingRight: '90px',
        paddingTop: '90px',
        paddingBottom: '40px',
    },
    card: {
        background: '#fff',
        borderRadius: '8px',
        padding: '30px',
        boxShadow: '0 0 10px rgba(229, 221, 221, 0.74)',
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