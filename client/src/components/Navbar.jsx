import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';

function Navbar() {
    const user = JSON.parse(localStorage.getItem('user'))
    return (
        <nav style={styles.nav}>
            <h1 style={styles.logo}><Link to="/" className='text-decoration-none' style={{ color: "white" }}>CartVerse</Link></h1>
            <div style={styles.links}>
                <Link to="/" style={styles.link}>Home</Link>
                <Link to="/about" style={styles.link}>About</Link>
                <Link to="/contact" style={styles.link}>Contact</Link>
                <Link to="/register" style={styles.link}>Register</Link>
                <Link to="/login" style={styles.link}>Login</Link>
                <Link to="/profile" style={styles.link}>Profile</Link>
                <Link to="/admin/login" style={styles.link}>Admin</Link>
                <Link to="/cart" style={styles.link}>Cart</Link>
                {user && <Link to="/orders" style={styles.link}>Orders</Link>}
            </div>
        </nav>
    )
}
const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#333',
        padding: '20px 20px',
    },
    logo: {
        color: '#fff',
        margin: 0,
    },
    links: {
        display: 'flex',
        gap: '15px',
    },
    link: {
        color: '#fff',
        textDecoration: 'none',
    },
}
export default Navbar