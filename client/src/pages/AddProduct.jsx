import { useState } from 'react'
function AddProduct() {
    const [formData, setFormData] = useState({ name: '', description: '', price: '' })
    const [image, setImage] = useState(null)
    const [status, setStatus] = useState('')
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }
    const handleImageChange = (e) => {
        setImage(e.target.files[0])
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        const token = localStorage.getItem('adminToken')
        if (!token) {
            setStatus('❌ Admin not logged in')
            return
        }
        const formDataToSend = new FormData()
        formDataToSend.append('name', formData.name)
        formDataToSend.append('description', formData.description)
        formDataToSend.append('price', formData.price)
        if (image) formDataToSend.append('image', image)
        try {
            const res = await fetch('/api/products/add', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formDataToSend
            })
            const data = await res.json()
            if (data.success) {
                setStatus('✅ Product added successfully!')
                setFormData({ name: '', description: '', price: '' })
                setImage(null)
            } else {
                setStatus('❌ ' + data.message)
            }
        } catch (err) {
            setStatus('❌ Server error')
        }
    }
    return (
        <div className="page">
            <h2>Add Product (Admin Only)</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <label>Name</label>
                <input type="text" name="name" value={formData.name}
                    onChange={handleChange} style={styles.input} />
                <label>Description</label>
                <textarea name="description" value={formData.description}
                    onChange={handleChange} style={styles.textarea}></textarea>
                <label>Price</label>
                <input type="number" name="price" value={formData.price}
                    onChange={handleChange} style={styles.input} />
                <label>Image</label>
                <input type="file" onChange={handleImageChange} style={styles.input} />
                <button type="submit" style={styles.button}>Add Product</button>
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
    textarea: { padding: '8px', borderRadius: '4px', border: '1px solid #ccc' },
    button: {
        backgroundColor: '#333', color: '#fff', padding: '10px', border:
            'none', borderRadius: '4px', cursor: 'pointer'
    },
    status: { marginTop: '10px', fontWeight: 'bold' }
}
export default AddProduct