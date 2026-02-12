import logo from '../assets/Torgue.webp'
import { Link, Outlet } from 'react-router'
import {useState} from "react";

function Layout() {
    const [goods, setGoods] = useState([])
    const [cards, setCards] = useState([
        {id: 0, status: false },
        {id: 1, status: false },
        {id: 2, status: false },
        {id: 3, status: false },
        {id: 4, status: false },
        {id: 5, status: false },
    ])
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
                <Outlet context={{goodsState: [goods, setGoods], cardsState: [cards, setCards]}} />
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