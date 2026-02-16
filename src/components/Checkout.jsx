import NoticeModal from './NoticeModal.jsx'
import {useState} from "react";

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

    if (guns.length > 0) {
        return <div className='checkoutContainer'>
            <div className="checkout">
                <NoticeModal />
            </div>
            <div className="yourCart">
                <span>CURRENT GUNS AND TOTAL PRICE</span>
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
                    <span>SEND YOUR DOLLARS DIRECTLY TO TORGUE AND GET A EXPLOSIVE DISCOUNTED PRICE! **** THE HYPERION!</span>
                    <div className="priceContainer">
                        <span className='dollar'>$</span>
                        {transformTotalPrice(discountedPrice)}
                    </div>
                </div>
            </div>
        </div>
    } else {
        return <div>
            <h2>RETURN HERE WHEN YOU HAVE ENOUGH COURAGE TO BUY OUR GUNS, COWARD!</h2>
        </div>
    }
}

export default Checkout;