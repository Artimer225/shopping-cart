import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router';
import ModalContent from './ModalContent.jsx';
import explosion from '../assets/explosion.png'
import torgueBadass from '../assets/torgue-badass.mp3'

export default function NoticeModal() {
    const [showModal, setShowModal] = useState(false);
    const [explosionClassName, setExplosion] = useState('explosionEffect')
    let navigate = useNavigate()


    const handleOpen = (e) => {
        setShowModal(true)
    }

    const EXPLOSION = async () => {
        if (explosionClassName === 'explosionEffect') {
            const audio = new Audio(torgueBadass)
            audio.volume = 0.1;
            audio.play()
            document.body.style.cursor = 'none';
            setTimeout(() => {
                setExplosion('explosionEffect clicked');
                setTimeout(() => {
                    navigate('/')
                    window.location.reload()
                }, 3000)
            }, 3900)
        }
        else setExplosion('explosionEffect')
    }

    return (
        <>
            <button className='checkoutBtn' onClick={(e) => handleOpen(e)}>
                EXPLOSIONS?!
            </button>
            <img className={explosionClassName} src={explosion} alt="explosion"/>
            {showModal && createPortal(
                <ModalContent onClose={() => setShowModal(false)} onAccept={() => EXPLOSION()}/>,
                document.body
            )}
        </>
    );
}