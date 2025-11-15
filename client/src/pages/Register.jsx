import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Register() {
    const [formData, setFormData] = useState({
        name: '', email: '', password:
            ''
    })
    const [status, setStatus] = useState('')
    const navigate = useNavigate()
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }
    const validateEmail = (email) => /\S+@\S+\.\S+/.test(email)
    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.name || !formData.email || !formData.password) {
            setStatus('❌ Please fill all fields.')
            return
        }
        if (!validateEmail(formData.email)) {
            setStatus('❌ Invalid email format.')
            return
        }
        if (formData.password.length < 6) {
            setStatus('❌ Password must be at least 6 characters.')
            return
        }
        console.log('User registered:', formData)
        setStatus('✅ Registration successful! Redirecting to login...')
        setTimeout(() => navigate('/login'), 1500)
    }
    return (
        <div className="page">
            <h2>Register</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <label>Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    style={styles.input}
                />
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
                <button type="submit" style={styles.button}>Register</button>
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
export default Register