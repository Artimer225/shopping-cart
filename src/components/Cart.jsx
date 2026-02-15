import { useOutletContext } from 'react-router';
import CardBtn from "./CardBtn.jsx";
import Checkout from './Checkout.jsx'

function Cart() {
    const {goodsState, cardsState} = useOutletContext()
    const [goods, setGoods] = goodsState
    const [cards, setCards] = cardsState

    const switchCard = (id) => {
        setCards(cards.map(card => {
            if (card.id === id) {
                return {...card, status: !card.status}
            } else {
                return card
            }
        }))
    }

    const totalPrice = () => {
        if (goods.length > 0) {
            return goods.reduce(
                (sum, curVal) => sum + (curVal.price * curVal.amount),
                0,)
        } else {
            return ''
        }
    }

    const hasGood = (id) => {
        return goods.find(good => good.id === id)
    }

    const transformPrice = (price, id) => {
        const arr = Array.from(String(price), Number)
        return arr.map((priceDigit, i) => {
            return <span className='priceTag' key={price+priceDigit+id}>{priceDigit}</span>
        })
    }

    const cartElements = goods.map(good => {
            return <div className='goodWrapper' key={good.id}>
                <div className="good">
                    <h1 className='gunName'>{good.type + ' ' + good.name}</h1>
                    <img src={good.img} alt={good.name + ' image'}/>
                </div>
                <div className="goodPrice">
                    <span className='dollar'>$</span>
                    {transformPrice(good.price, good.id)}
                </div>
                <div className="cartBtns">
                    <CardBtn gun={hasGood(good.id)} setGoods={setGoods} switchCard={switchCard}/>
                </div>
            </div>
        }
    )

    return (
        <div className="cartContainer">
            <div className='cartGrid'>
                {cartElements}
            </div>
            <Checkout guns={goods}/>
        </div>

    )
}

export default Cart;