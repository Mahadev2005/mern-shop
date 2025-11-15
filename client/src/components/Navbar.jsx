import { Link } from 'react-router-dom'
function Navbar() {
    return (
        <nav style={styles.nav}>
            <h1 style={styles.logo} className='text-decoration-none'>CartVerse</h1>
            <div style={styles.links}>
                <Link to="/" style={styles.link}>Home</Link>
                <Link to="/about" style={styles.link}>About</Link>
                <Link to="/contact" style={styles.link}>Contact</Link>
                <Link to="/register" style={styles.link}>Register</Link>
                <Link to="/login" style={styles.link}>Login</Link>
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
        textDecoration: 'none',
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