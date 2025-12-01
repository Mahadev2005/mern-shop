import { useState } from 'react'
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
        <div className="row">
            <div className="col" style={styles.nogutter}>
                <div style={styles.box1}>
                    <div className="row" style={styles.address}>
                        <p style={styles.label}>📍 Address :</p>
                        <p style={styles.details}>  123, Market Street, Bengaluru, </p>
                        <p style={styles.details}>Karnataka – 560001</p>
                    </div>
                    <div className="row" style={styles.phone}>
                        <p style={styles.label}>📞 Phone :</p>
                        <p style={styles.details}>+91 98765 43210</p>
                    </div>
                    <div className="row" style={styles.email}>
                        <p style={styles.label}>📧 General Support :</p>
                        <p style={styles.details}>contactus@gmail.com</p>
                    </div>
                </div>
            </div>
            <div className="col" style={styles.nogutter}>
                <div style={styles.box2}>
                    <h2 className='mb-5 d-flex justify-content-center'>Send Us A Message</h2>
                    <p style={styles.qoute}>Every message matters to us.</p>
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
                            placeholder="What would you like to convey......"
                            rows="4"
                            style={styles.textarea}
                        ></textarea>
                        <button type="submit" style={styles.button}>Send Message</button>
                    </form>
                    {status && <p style={styles.status}>{status}</p>}
                </div>
            </div>
        </div>
    )
}
const styles = {
    box1: {
        border: '1px solid #000000ff',
        padding: '40px',
        paddingBottom: '62px',
        paddingTop: '80px',
        backgroundColor: ' #000000ff'

    },
    box2: {
        border: '1px solid #ffffffff',
        padding: '40px'

    },
    nogutter: {
        paddingLeft: '0px ',
        paddingRight: '0px',
    },
    address: {
        paddingLeft: '200px',
        paddingTop: '40px',
        paddingBottom: '40px'
    },
    phone: {
        paddingLeft: '200px',
        paddingBottom: '40px'
    },
    email: {
        paddingLeft: '200px',
        paddingBottom: '40px'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '400px',
    },
    label: {
        fontWeight: 'bold',
        color: 'white'
    },
    details: {
        color: 'white'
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
    qoute: {
        paddingLeft: '28px',
        fontSize: '18px',
    },
    status: {
        marginTop: '10px',
        fontWeight: 'bold',
    },
}
export default Contact