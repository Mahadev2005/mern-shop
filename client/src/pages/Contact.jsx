import { useState } from 'react'
import '../index.css'
import 'bootstrap/dist/css/bootstrap.min.css';


function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState('')
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }
    const validateEmail = (email) => {
        return /\S+@\S+\.\S+/.test(email)
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.name || !formData.email || !formData.message) {
            setStatus('❌ Please fill in all fields.')
            return
        }
        if (!validateEmail(formData.email)) {
            setStatus('❌ Please enter a valid email address.')
            
            return
        }
        console.log('Form submitted:', formData)
        setStatus('✅ Message sent successfully! (simulation)')
        setFormData({ name: '', email: '', message: '' })
    }
    return (
        <div className="row ">
            <div className="col">

        </div>
        <div className="col  align-center pt-5 page">
            <h2 className='text-center'>Contact Us</h2>
            <p className='text-center'>We’d love to hear from you! Please fill out the form below.</p>
            <div className='p-5'>
            <form onSubmit={handleSubmit} style={styles.form}>
                <label style={styles.label}>Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    style={styles.input}
                />
                <label style={styles.label}>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    style={styles.input}
                />
                <label style={styles.label}>Message</label>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message"
                    rows="4"
                    style={styles.textarea}
                ></textarea>
                <button type="submit" style={styles.button}>Send Message</button>
            </form>
            {status && <p style={styles.status}>{status}</p>}
            </div>
        </div>
        <div className="col">

        </div>
        
        </div>
    )
}
const styles = {
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '400px',
    },
    label: {
        fontWeight: 'bold',
    },
    input: {
        padding: '8px',
        borderRadius: '4px',
        border: '1px solid #ccc',
    },
    textarea: {
        padding: '8px',
        borderRadius: '4px',
        border: '1px solid #ccc',
    },
    button: {
        backgroundColor: '#333',
        color: '#fff',
        padding: '10px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    status: {
        marginTop: '10px',
        fontWeight: 'bold',
    },
}
export default Contact
