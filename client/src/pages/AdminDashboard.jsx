import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
function AdminDashboard() {
    const [admin, setAdmin] = useState(null)
    const [status, setStatus] = useState('Loading...')
    const navigate = useNavigate()
    useEffect(() => {
        const token = localStorage.getItem('adminToken')
        if (!token) {
            navigate('/admin/login')
            return
        }
        fetch('/api/auth/admin-profile', {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setAdmin(data.admin)
                    setStatus('')
                } else {
                    setStatus('Access denied or session expired')
                }
            })
            .catch(() => setStatus('Server error'))
    }, [navigate])
    const handleLogout = () => {
        localStorage.removeItem('adminToken')
        localStorage.removeItem('admin')
        navigate('/admin/login')
    }

    if (status) return <p>{status}</p>
    return (
        <div className="page">
            <h2>Admin Dashboard</h2>
            <p><b>Name:</b> {admin.name}</p>
            <p><b>Email:</b> {admin.email}</p>
            <p><b>Role:</b> Admin</p>
            <Link to="/admin/add-product" style={{ color: 'blue', textDecoration: 'underline' }}>
                <button style={styles.add}>Add Product</button>
            </Link>
            <button onClick={handleLogout} style={styles.logout}>Logout</button>
        </div>
    )
}


const styles = {
    logout: {
        backgroundColor: '#333',
        color: '#fff',
        padding: '10px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '15px',
        marginLeft: '10px'
    },
    add: {
        backgroundColor: '#1dd4f0ff',
        color: '#fff',
        padding: '10px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '15px'
    },
    // box: {
    //     paddingBottom: '10px'
    // }
}
export default AdminDashboard
