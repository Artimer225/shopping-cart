import logo from '../assets/Torgue.webp'
import mrTorgue from '../assets/mr_torgue.png'
import { Link } from 'react-router'

function Home() {
    return (
            <div className="outerContent">
                <div className="content">
                    <h1>DID YOU KNOW THAT <span className='danger'>NINETY-SEVEN PERCENT</span> OF ALL LIVING THINGS ON
                        PANDORA AREN'T EXPLODIN' RIGHT
                        NOW?
                        THAT'S BULL****! BUY <span className='torgue'>TORGUE!</span></h1>
                    <img src={mrTorgue} alt="Mister Torgue"/>
                </div>
            </div>
    )
}

export default Home;