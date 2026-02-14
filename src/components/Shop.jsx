import { useState } from 'react';
import { useOutletContext } from 'react-router';
import guns from './goods.js'
import CardBtn from "./CardBtn.jsx";


function Shop() {
    const {goodsState, cardsState} = useOutletContext()
    const [goods, setGoods] = goodsState
    const [cards, setCards] = cardsState

    const isInCart = (id) => {
        return cards.find(card => card.id === id && card.status)
    }

    const switchCard = (id) => {
        setCards(cards.map(card => {
            if (card.id === id) {
                return {...card, status: !card.status}
            } else {
                return card
            }
        }))
    }

    const hasGood = (id) => {
        return goods.find(good => good.id === id)
    }

    const addToCart = (e, id) => {
        const neededGun = guns.find(gun => gun.id === id)
        if (neededGun && !hasGood(id)) {
            setGoods([...goods, {...neededGun}])
            switchCard(id)
        }
    }

    const transformPrice = (price, id) => {
        const arr = Array.from(String(price), Number)
        return arr.map((priceDigit, i) => {
            return <span className='priceTag' key={price+priceDigit+id}>{priceDigit}</span>
        })
    }

    const cardElements = guns.map(gun =>
        <div className="cardWrapper" key={gun.id}>
            <div className="card">
                <h1 className='gunName'>{gun.name}</h1>
                <img src={gun.img} alt={gun.name + ' image'}/>
                <div>
                    <p className="type">{gun.type}</p>
                    <p className='description'>{gun.description}</p>
                    <div className="cardBtns">
                        <button className='addBtn' onClick={(e) => addToCart(e, gun.id)}>
                            {isInCart(gun.id) ? 'In the cart' : 'Add to cart'}
                        </button>
                        {isInCart(gun.id) &&
                            <CardBtn gun={hasGood(gun.id)} setGoods={setGoods} switchCard={switchCard}/>}
                    </div>
                </div>
            </div>
            <div className="priceWrapper">
                <span className='dollar'>$</span>
                {transformPrice(gun.price, gun.id)}
            </div>
        </div>
    )

    return (
        <div className="cardGrid">
            {cardElements}
        </div>
    )
}

export default Shop;