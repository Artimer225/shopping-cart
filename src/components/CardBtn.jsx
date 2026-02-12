const decrement = (numOfGoods, id, setGoods, switchCard) => {
    if (numOfGoods === 1) {
        setGoods(goods => goods.filter(item =>
            item.id !== id))
        switchCard(id)
    } else {
        setGoods(prevGoods => prevGoods.map(item =>
            item.id === id ? {...item, amount: item.amount- 1} : item))
    }
}

const increment = (amount, id, setGoods) => {
    setGoods(prevGoods => prevGoods.map(item =>
        item.id === id ? {...item, amount: item.amount + 1} : item))
}

const handleInputChange = (e, id, setGoods, switchCard) => {
    const newValue = parseInt(e.target.value) || 0;
    if (newValue <= 0) {
        setGoods(goods => goods.filter(item =>
            item.id !== id))
        switchCard(id)
    } else {
    setGoods(prevGoods => prevGoods.map(item =>
        item.id === id ? { ...item, amount: newValue } : item
    ))
    }

};

export default function CardBtn({gun, setGoods, switchCard}) {
    return (
        <>
            <button onClick={(e) => decrement(gun.amount, gun.id, setGoods, switchCard)}>-</button>
            <input type="number" min={0} value={gun.amount} onChange={(e) => handleInputChange(e, gun.id, setGoods, switchCard)}/>
            <button onClick={() => increment(gun.amount, gun.id, setGoods)}>+</button>
        </>
    )
}