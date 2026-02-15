function Checkout({guns}) {
    const numberOfguns = () => {
        if (guns.length > 0) {
            return guns.reduce(
                (sum, curVal) => sum + curVal.amount,
                0,)
        } else {
            return null
        }
    }

    const transformTotalPrice = (price) => {
        const arr = Array.from(String(price), Number)
        return arr.map((priceDigit, i) => {
            return <span className='priceTag' key={`digit-${i}-${priceDigit}`}>{priceDigit}</span>
        })
    }

    const totalPrice = () => {
        if (guns.length > 0) {
            return guns.reduce(
                (sum, curVal) => sum + (curVal.price * curVal.amount),
                0,)
        } else {
            return null
        }
    }

    const discountedPrice = Math.ceil(totalPrice() - ((totalPrice() / 100) * 10))

    return (
        <div className='checkoutContainer'>
            <div className="checkout">
                <button className='addBtn'>BUY IT NOW OR GET OUT</button>
                <span>TIME AND PLACE CAN BE NEGOTIATED VIA MAIL</span>
            </div>
            <div className="yourCart">
                <span>CURRENT GUNS</span>
                <div className="gunsAmount">
                    <span>BOOM-STICKS ({numberOfguns()})</span>
                    <div className="priceContainer">
                        <span className='dollar'>$</span>
                        {transformTotalPrice(totalPrice())}
                    </div>
                </div>
            </div>
            <div className="discount">
                <div className="discountedPrice">
                    <span>SEND YOUR DOLLARS DIRECTLY TO TORGUE AND GET A EXPLOSIVE DISCOUNT! F*CK THE HYPERION!</span>
                    <div className="priceContainer">
                        <span className='dollar'>$</span>
                        {transformTotalPrice(discountedPrice)}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout;