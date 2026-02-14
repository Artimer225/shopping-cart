import occultist from '../assets/occultist.avif'
import tunguska from '../assets/tunguska.avif'
import containedBlast from '../assets/contained_blast.avif'
import echo from '../assets/echo.avif'
import flakker from '../assets/flakker.avif'
import bearcat from '../assets/bearcat.avif'

const guns = [
    {
        id: 0,
        name: 'Occultist',
        img: occultist,
        description: 'The only way you can control people is to lie to them.',
        type: 'Pistol',
        price: 25301,
        amount: 1,
    }, {
        id: 1,
        name: 'Tunguska',
        img: tunguska,
        description: 'Crack in the skye.',
        type: 'Launcher',
        price: 34681,
        amount: 1,
    }, {
        id: 2,
        name: 'Contained Blast',
        img: containedBlast,
        description: 'Put a lid on it.',
        type: 'Assault Rifle',
        price: 89012,
        amount: 1,
    }, {
        id: 3,
        name: 'Echo',
        img: echo,
        description: "Don't make me repeat myself.",
        type: 'Pistol',
        price: 1923,
        amount: 1,
    }, {
        id: 4,
        name: 'Flakker',
        img: flakker,
        description: "Flak the world.",
        type: 'Shotgun',
        price: 382670,
        amount: 1,
    }, {
        id: 5,
        name: 'Bearcat',
        img: bearcat,
        description: 'I love the smell of popcorn in the morning.',
        type: 'Assault Rifle',
        price: 29640,
        amount: 1,
    }
]

export default guns;