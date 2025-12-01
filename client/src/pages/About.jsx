import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
    return (
        <div style={styles.base}>

            <div style={styles.logo}>
                <img
                    src="/logo.png"
                    alt="About"
                    style={{ width: "300px", borderRadius: "10px" }}
                    className='rounded-circle d-block mx-auto'
                />
            </div>
            <h1 className='d-flex justify-content-center text-white'>About Us</h1>
            <div style={styles.para} className='text-center'>
                <p className='text-white'>
                    Welcome to TurboRig — your trusted destination for high-quality PC components.We started TurboRig
                    with one mission: to make building your dream PC easier, affordable, and more reliable than ever.
                    At TurboRig, we understand that every PC build is unique. Whether you're a gamer, a creator, or a
                    tech enthusiast, the right components can take your performance to the next level. That’s why we
                    carefully select every product we offer — from powerful processors and graphics cards to cabinets,
                    accessories, and peripherals.
                </p>
            </div>

        </div>
    );
}

const styles = {
    base: {
        backgroundColor: 'black',
        marginLeft: '-20px',
        marginTop: '-20px',
        marginRight: '-20px',
        marginBottom: '-20px',
        paddingBottom: '200px'
    },
    para: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '0 20px', 
        paddingTop: '30px'
    },
    logo: {

    }
}

export default About;
