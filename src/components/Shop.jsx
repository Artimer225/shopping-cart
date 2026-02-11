import flakker from '../assets/flakker.png'
import { useState } from 'react';
import { useOutletContext } from 'react-router';
import guns from './goods.js'

function Shop() {
    const [goods, setGoods] = useOutletContext()
    const [cards, setCards] = useState([
        {id: 0, status: false },
        {id: 1, status: false },
        {id: 2, status: false },
        {id: 3, status: false },
        {id: 4, status: false },
        {id: 5, status: false },
    ])

    const isInCart = (id) => {
        return cards.find(card => card.id === id && card.status)
    }

    const switchCard = (id) => {
        const addedCard = cards.find(card => card.id === id)
        addedCard.status = !addedCard.status;
        setCards([...cards, addedCard])
    }

    const hasGood = (id) => {
        return goods.find(good => good.id === id)
    }

    const addToCart = (e, id) => {
        const neededGun = guns.find(gun => gun.id === id)
        if (neededGun && !hasGood(id)) {
            setGoods([...goods, neededGun])
            switchCard(id)
        }
    }

    const decrement = (numOfGoods, id) => {
        if (numOfGoods === 1) {
            setGoods([])
            switchCard(id)
        }
    }

    const increment = (numOfGoods, id) => {
        console.log(goods)
        console.log(id)
        console.log(goods.find(val => val.id === id))
        const good = hasGood(id)
        const good2 = goods.find(gunnn => gunnn.id === id)
        console.log(good)
        console.log(good2)
        good.amount = good.amount++
    }

    function CardBtn({numOfGoods, id}) {
        return (
            <>
                <button onClick={(e) => decrement(numOfGoods, id)}>-</button>
                <input type="number" min={0} defaultValue={numOfGoods}/>
                <button onClick={() => increment(id)}>+</button>
            </>
        )
    }

    const cardElements = guns.map(gun =>
        <div className="card" key={gun.id}>
            <img src={gun.img} alt='Flakker image'/>
            <h1>{gun.name}</h1>
            <div>
                <button onClick={(e) => addToCart(e, gun.id)}>
                    {isInCart(gun.id) ? 'In the cart' : 'Add to cart'}
                </button>
                {isInCart(gun.id) && <CardBtn numOfGoods={gun.amount} id={gun.id}/>}
            </div>
        </div>)

    return (
        <div className="cardGrid">
            {cardElements}
        </div>
    )
}

export default Shop;