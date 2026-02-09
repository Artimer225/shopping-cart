import logo from '../assets/Torgue.webp'
import mrTorgue from '../assets/mr_torgue.png'
import { Link } from 'react-router'

function Home() {
    return (
        <main>
            <header>
                <div className="headerContainer">
                    <img className='logo' src={logo} alt="Torgue Logo"/>
                    <nav>
                        <Link to="home">HOME</Link>
                        <Link to='/'>SHOP</Link>
                        <Link to='/'>SHOPPING CART</Link>
                    </nav>
                </div>
            </header>
            <article>
                <div className="content">
                    <h1>DID YOU KNOW THAT <span className='danger'>NINETY-SEVEN PERCENT</span> OF ALL LIVING THINGS ON
                        PANDORA AREN'T EXPLODIN' RIGHT
                        NOW?
                        THAT'S BULL****! BUY <span className='torgue'>TORGUE!</span></h1>
                    <img src={mrTorgue} alt="Mister Torgue"/>
                </div>
            </article>
            <footer>
                <div className="footerContent">
                    <div className="about">
                        <img src={logo} alt="Torgue logo" className="footer-logo"/>
                        <p>WANT MORE <span className="danger">BANG</span> FOR YOU BUCK? <span className="danger">BUY TORGUE!
                    </span></p>
                    </div>
                    <div className="reminder">
                        <p>NOTHING IS MORE BADASS THAN TREATING A WOMAN WITH RESPECT!</p>
                        <h2>Mister Torgue High-Five Flexington</h2>
                    </div>
                </div>
            </footer>
        </main>
    )
}

export default Home;