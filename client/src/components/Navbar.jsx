import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

function Navbar() {

    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

    // Hover states
    const [hover, setHover] = useState({
        home: false,
        about: false,
        contact: false,
        login: false,
        register: false,
        profile: false,
        logout: false,
        admin: false,
        cart: false,
        orders: false
    });

    useEffect(() => {
        window.addEventListener("authChanged", () => {
            setToken(localStorage.getItem("token"));
            setUser(JSON.parse(localStorage.getItem("user")));
        });
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.dispatchEvent(new Event("authChanged"));
    };

    const linkBase = {
        color: "#ffffff",
        textDecoration: "none",
        cursor: "pointer",
        transition: "0.3s ease",
    };

    const linkHover = {
        color: "#00eaff",
        textShadow: "0 0 10px #00eaff",
    };

    const getStyle = (key) =>
        hover[key] ? { ...linkBase, ...linkHover } : linkBase;

    return (
        <nav style={styles.nav}>
            <h1 style={styles.logo}>
                <Link to="/" className='text-decoration-none' style={{ color: "#ffffff" }}>
                    TurboRig
                </Link>
            </h1>

            <div style={styles.links}>

                <Link
                    to="/"
                    style={getStyle("home")}
                    onMouseEnter={() => setHover(prev => ({ ...prev, home: true }))}
                    onMouseLeave={() => setHover(prev => ({ ...prev, home: false }))}
                >
                    Home
                </Link>

                <Link
                    to="/about"
                    style={getStyle("about")}
                    onMouseEnter={() => setHover(prev => ({ ...prev, about: true }))}
                    onMouseLeave={() => setHover(prev => ({ ...prev, about: false }))}
                >
                    About
                </Link>

                <Link
                    to="/contact"
                    style={getStyle("contact")}
                    onMouseEnter={() => setHover(prev => ({ ...prev, contact: true }))}
                    onMouseLeave={() => setHover(prev => ({ ...prev, contact: false }))}
                >
                    Contact
                </Link>

                {!token && (
                    <>
                        <Link
                            to="/login"
                            style={getStyle("login")}
                            onMouseEnter={() => setHover(prev => ({ ...prev, login: true }))}
                            onMouseLeave={() => setHover(prev => ({ ...prev, login: false }))}
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            style={getStyle("register")}
                            onMouseEnter={() => setHover(prev => ({ ...prev, register: true }))}
                            onMouseLeave={() => setHover(prev => ({ ...prev, register: false }))}
                        >
                            Register
                        </Link>
                    </>
                )}

                {token && (
                    <>
                        <Link
                            to="/profile"
                            style={getStyle("profile")}
                            onMouseEnter={() => setHover(prev => ({ ...prev, profile: true }))}
                            onMouseLeave={() => setHover(prev => ({ ...prev, profile: false }))}
                        >
                            Profile
                        </Link>

                        <button
                            onClick={handleLogout}
                            style={{
                                ...getStyle("logout"),
                                background: "none",
                                border: "none",
                                padding: 0
                            }}
                            onMouseEnter={() => setHover(prev => ({ ...prev, logout: true }))}
                            onMouseLeave={() => setHover(prev => ({ ...prev, logout: false }))}
                        >
                            Logout
                        </button>
                    </>
                )}

                <Link
                    to="/admin/login"
                    style={getStyle("admin")}
                    onMouseEnter={() => setHover(prev => ({ ...prev, admin: true }))}
                    onMouseLeave={() => setHover(prev => ({ ...prev, admin: false }))}
                >
                    Admin
                </Link>

                <Link
                    to="/cart"
                    style={getStyle("cart")}
                    onMouseEnter={() => setHover(prev => ({ ...prev, cart: true }))}
                    onMouseLeave={() => setHover(prev => ({ ...prev, cart: false }))}
                >
                    Cart
                </Link>

                {user && (
                    <Link
                        to="/orders"
                        style={getStyle("orders")}
                        onMouseEnter={() => setHover(prev => ({ ...prev, orders: true }))}
                        onMouseLeave={() => setHover(prev => ({ ...prev, orders: false }))}
                    >
                        Orders
                    </Link>
                )}
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#000000ff',
        padding: '20px 20px'
    },
    logo: {
        margin: 0,
        paddingLeft: '55px'
    },
    links: {
        display: 'flex',
        gap: '15px'
    }
};

export default Navbar;
