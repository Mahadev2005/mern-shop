import { useEffect, useState } from 'react'
function Orders() {
    const [orders, setOrders] = useState([])
    const [status, setStatus] = useState('Loading orders...')
    const [openOrderId, setOpenOrderId] = useState(null)
    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            window.location.href = '/login'
            return
        }
        fetch('/api/orders/my', { headers: { Authorization: `Bearer ${token}` } })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setOrders(data.orders)
                    setStatus('')
                } else {
                    setStatus('Failed to load orders')
                }
            })
            .catch(() => setStatus('Server error'))
    }, [])
    if (status) return <p>{status}</p>
    if (orders.length === 0) return (
        <div className="page">
            <h2>Your Orders</h2>
            <p>You have no orders yet.</p>
        </div>
    )
    return (
        <div className="page">
            <h2>Your Orders</h2>
            {orders.map(order => {
                const total = order.totalAmount
                const isOpen = openOrderId === order._id
                return (
                    <div key={order._id} style={styles.orderCard}>
                        <div style={styles.orderHeader}>
                            <div>
                                <b>Order ID:</b> {order._id}<br />
                                <b>Date:</b> {new Date(order.createdAt).toLocaleString()}
                            </div>
                            <div>
                                <b>Total:</b> ₹{total}
                            </div>
                            <button onClick={() => setOpenOrderId(isOpen ? null : order._id)}
                                style={styles.toggleBtn}>
                                {isOpen ? 'Hide' : 'View'} Items
                            </button>
                        </div>
                        {isOpen && (
                            <div style={styles.items}>
                                {order.items.map((it, idx) => (
                                    <div key={idx} style={styles.itemRow}>
                                        {it.productId?.image && (
                                            <img src={`http://localhost:5000/uploads/${it.productId.image}`}
                                                alt={it.productId.name} style={styles.itemImg} />
                                        )}
                                        <div style={{ flex: 1 }}>
                                            <div><b>{it.productId?.name}</b></div>
                                            <div>₹{it.productId?.price} × {it.quantity}</div>
                                        </div>
                                        <div>
                                            ₹{(it.productId?.price || 0) * it.quantity}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}
const styles = {
    orderCard: {
        background: '#fff', borderRadius: '8px', padding: '12px',
        marginBottom: '12px', boxShadow: '0 0 6px rgba(0,0,0,0.08)'
    },
    orderHeader: {
        display: 'grid', gridTemplateColumns: '1fr auto auto', gap:
            '12px', alignItems: 'center'
    },
    toggleBtn: { background: '#333', color: '#fff', border: 'none', padding: '8px 10px', borderRadius: '4px', cursor: 'pointer' },
    items: { marginTop: '10px', borderTop: '1px solid #eee', paddingTop: '10px' },
    itemRow: { display: 'flex', gap: '12px', alignItems: 'center', padding: '8px 0' },
    itemImg: {
        width: '60px', height: '60px', objectFit: 'cover', borderRadius:
            '6px'
    }
}
export default Orders