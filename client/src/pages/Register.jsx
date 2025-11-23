import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';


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
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.name || !formData.email || !formData.password) {
            setStatus('❌ Please fill all fields.')
            return
        }
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            const data = await res.json()
            if (data.success) {
                setStatus('✅ Registration successful! Redirecting to login...')
                setTimeout(() => navigate('/login'), 1500)
            } else {
                setStatus('❌ ' + data.message)
            }
        } catch (err) {
            setStatus('❌ Server error')
        }
    }
    return (
        <div className='row'>
            <div className='col'></div>

            <div className='container col pt-5 ' style={styles.box}>
                <h2 className='pt-3  d-flex justify-content-center'>Register</h2>
                <form className='pt-5  d-flex justify-content-center' onSubmit={handleSubmit} style={styles.form}>
                    <label style={styles.label}>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        style={styles.input}
                    />
                    <label style={styles.label}>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        style={styles.input}
                    />
                    <label style={styles.label}>Password</label>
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
            <div className='col'></div>
        </div>
    )
}
const styles = {
    box: {
        borderRadius: '8px',
        border: '1px solid #ccc',
        padding: '46px',
        background: '#f5f5f5'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '400px',
        paddingBottom: '40px',
        paddingLeft: '80px'
    },
    label: {
        fontWeight: 'bold',
    },
    input: {
        padding: '8px',
        borderRadius: '4px',
        border: '1px solid #ccc'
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
export default Register