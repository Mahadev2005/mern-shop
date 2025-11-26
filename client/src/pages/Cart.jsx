import { useEffect, useState } from 'react'
function Cart() {
    const [cartItems, setCartItems] = useState([])
    const [status, setStatus] = useState('Loading...')
    const fetchCart = async () => {
        const token = localStorage.getItem('token')
        if (!token) {
            window.location.href = '/login'
            return
        }
        const res = await fetch('/api/cart', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        const data = await res.json()
        if (data.success) {
            setCartItems(data.items)
            setStatus('')
        } else {
            setStatus('Failed to load cart')
        }
    }
    useEffect(() => {
        fetchCart()
    }, [])
    const updateQuantity = async (id, qty) => {
        5
        if (qty < 1) return
        const token = localStorage.getItem('token')
        await fetch(`/api/cart/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json', Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ quantity: qty })
        })
        fetchCart()
    }
    const deleteItem = async (id) => {
        const token = localStorage.getItem('token')
        await fetch(`/api/cart/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        })
        fetchCart()
    }
    const handleCheckout = async () => {
        const token = localStorage.getItem('token')
        if (!token) {
            window.location.href = '/login'
            return
        }
        try {
            const res = await fetch('/api/orders/checkout', {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` }
            })
            const data = await res.json()
            3
            if (data.success) {
                alert('✅ Order placed successfully!')
                setCartItems([]) // clear frontend cart view
            } else {
                alert('❌ ' + data.message)
            }
        } catch (err) {
            alert('❌ Server error')
        }
    }
    const total = cartItems.reduce((sum, item) => sum + item.productId.price * item.quantity, 0)
    if (status) return <p>{status}</p>
    return (
        <div className="page">
            <h2>Your Cart</h2>
            {cartItems.length === 0 && <p>No items in cart.</p>}
            {cartItems.map((item) => (
                <div key={item._id} style={styles.card}>
                    <img src={`http://localhost:5000/uploads/${item.productId.image}`}
                        alt={item.productId.name} style={styles.image} />
                    <div>
                        <h3>{item.productId.name}</h3>
                        <p>₹{item.productId.price}</p>
                        <div style={styles.controls}>
                            <button onClick={() => updateQuantity(item._id, item.quantity -
                                1)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item._id, item.quantity +
                                1)}>+</button>
                            <button onClick={() => deleteItem(item._id)} style={styles.delete}
                            >🗑️</button>
                        </div>
                    </div>
                </div>
            ))}
            <h3>Total : {total}</h3>
            {cartItems.length > 0 && (
                <button onClick={handleCheckout} style={styles.checkout}>Checkout</button>
            )}
        </div>
    )
}
const styles = {
    card: {
        display: 'flex',
        gap: '15px',
        background: '#fff',
        padding: '10px',
        marginBottom: '10px',
        borderRadius: '8px',
        boxShadow: '0 0 5pxrgba(0,0,0,0.1)'
    },
    image: {
        width: '100px',
        height: '100px',
        objectFit: 'cover',
        borderRadius: '8px'
    },
    controls: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    },
    delete: {
        background: 'red',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        padding: '5px 10px'
    },
    checkout: {
        background: 'green',
        color: '#fff',
        padding: '10px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '20px'
    }
}
export default Cart