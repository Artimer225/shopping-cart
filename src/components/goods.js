import occultist from '../assets/occultist.png'
import tunguska from '../assets/tunguska.png'
import containedBlast from '../assets/contained_blast.png'
import echo from '../assets/echo.png'
import unkemptHarold from '../assets/unkempt_harold.webp'
import bearcat from '../assets/bearcat.png'

const guns = [
    {
        id: 0,
        name: 'Occultist',
        img: occultist,
        description: 'The only way you can control people is to lie to them.',
        price: 2500,
        amount: 1,
    }, {
        id: 1,
        name: 'Tunguska',
        img: tunguska,
        description: 'Crack in the skye.',
        price: 6500,
        amount: 1,
    }, {
        id: 2,
        name: 'Contained Blast',
        img: containedBlast,
        description: 'Put a lid on it.',
        price: 1200,
        amount: 1,
    }, {
        id: 3,
        name: 'Echo',
        img: echo,
        description: "Don't make me repeat myself.",
        price: 3333,
        amount: 1,
    }, {
        id: 4,
        name: 'Unkempt Harold',
        img: unkemptHarold,
        description: "I wasn't counting either.",
        price: 9999,
        amount: 1,
    }, {
        id: 5,
        name: 'Bearcat',
        img: bearcat,
        description: 'I love the smell of popcorn in the morning.',
        price: 2960,
        amount: 1,
    }
]

export default guns;