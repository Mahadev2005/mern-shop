import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function AdminLogin() {
    const [formData, setFormData] = useState({ email: '', password: '' })
    const [status, setStatus] = useState('')
    const navigate = useNavigate()
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.email || !formData.password) {
            setStatus('❌ Please fill all fields.')
            return
        }
        try {
            const res = await fetch('/api/auth/admin-login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            const data = await res.json()
            if (data.success) {
                localStorage.setItem('adminToken', data.token)
                localStorage.setItem('admin', JSON.stringify(data.user))
                setStatus('✅ Admin login successful! Redirecting...')
                setTimeout(() => navigate('/admin/dashboard'), 1500)
            } else {
                setStatus('❌ ' + data.message)
            }
        } catch (err) {
            setStatus('❌ Server error')
        }
    }
    return (
        <div className="row">
            <div className="col"></div>
            <div className="col pt-5" style={styles.box}>
                <h2 className='pt-3 d-flex justify-content-center' style={styles.head}>Admin Login</h2>
                <form className='pt-5 mt-5' onSubmit={handleSubmit} style={styles.form}>
                    <label style={styles.label}>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter admin email"
                        style={styles.input}
                    />
                    <label style={styles.label}>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter admin password"
                        style={styles.input}
                    />
                    <button type="submit" style={styles.button}>Login</button>
                </form>
                {status && <p style={styles.status}>{status}</p>}
            </div>
            <div className="col"></div>
        </div>
    )
}
const styles = {
    box: {
        borderRadius: '8px',
        border: '1px solid #ccc',
        paddingLeft: '80px',
        paddingBottom: '40px',
        background: '#f5f5f5'

    },
    head: {
        paddingRight: '50px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '400px',
        padding: '40px',
    },
    input: {
        padding: '8px',
        borderRadius: '4px',
        border: '1px solid #ccc'
    },
    label: {
        fontWeight: 'bold',
    },
    button: {
        background: '#333',
        color: '#fff',
        padding: '10px',
        border: 'none',
        borderRadius: '4px'
    },
    status: {
        marginTop: '10px',
        fontWeight: 'bold'
    }
}
export default AdminLogin