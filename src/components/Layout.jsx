import logo from '../assets/Torgue.webp'
import { Link, Outlet } from 'react-router'
import {useState} from "react";

function Layout() {
    const [goods, setGoods] = useState([])

    const goodsAmount = () => {
        if (goods.length > 0) {
            return goods.reduce(
                (sum, curVal) => sum + curVal.amount,
                0,)
        } else {
            return ''
        }
    }

    return (
        <main>
            <header>
                <div className="headerContainer">
                    <img className='logo' src={logo} alt="Torgue Logo"/>
                    <nav>
                        <Link to='/'>HOME</Link>
                        <Link to='shop'>SHOP</Link>
                        <Link to='cart'>SHOPPING CART {goodsAmount() > 0 ? '| ' + goodsAmount() : ''}</Link>
                    </nav>
                </div>
            </header>
            <article>
                <Outlet context={[goods, setGoods]} />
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

export default Layout;