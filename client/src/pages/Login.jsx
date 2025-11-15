import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' })
    const [status, setStatus] = useState('')
    const navigate = useNavigate()
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.email || !formData.password) {
            setStatus('❌ Please fill all fields.')
            return
        }
        console.log('User logged in:', formData)
        localStorage.setItem('user', JSON.stringify(formData)) 
        setStatus('✅ Login successful! Redirecting...')
        setTimeout(() => navigate('/'), 1500)
    }
    return (
        <div className="page">
            <h2>Login</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    style={styles.input}
                />
                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    style={styles.input}
                />
                <button type="submit" style={styles.button}>Login</button>
            </form>
            {status && <p style={styles.status}>{status}</p>}
        </div>
    )
}
const styles = {
    form: {
        display: 'flex', flexDirection: 'column', gap: '10px', maxWidth:
            '400px'
    },
    input: { padding: '8px', borderRadius: '4px', border: '1px solid #ccc' },
    button: {
        background: '#333', color: '#fff', padding: '10px', border: 'none',
        borderRadius: '4px'
    },
    status: { marginTop: '10px', fontWeight: 'bold' }
}
export default Login