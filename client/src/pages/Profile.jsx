import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Profile() {
    const [user, setUser] = useState(null)
    const [status, setStatus] = useState('Loading...')
    const navigate = useNavigate()
    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }
        fetch('/api/auth/profile', {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setUser(data.user)
                    setStatus('')
                } else {
                    setStatus('Unauthorized')
                }
            })
            .catch(() => setStatus('Server error'))
    }, [navigate])
    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }
    if (status) return <p>{status}</p>
    return (
        <div className="page">
            <h2>User Profile</h2>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <button onClick={handleLogout} style={styles.button}>Logout</button>
        </div>
    )
}
const styles = {
    button: {
        background: '#333',
        color: '#fff',
        padding: '10px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    }
}
export default Profile
