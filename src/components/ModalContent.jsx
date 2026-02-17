export default function ModalContent({ onClose, onAccept }) {
    return (
        <div className="dialogOverlay">
        <dialog className="modal">
            <div className="modalHeading">
                <span>DELIVERY PROTOCOL</span>
            </div>
            <p className='modalText'>TIME AND PLACE OF DELIVERY CAN BE NEGOTIATED VIA MAIL! OR JUST STAND IN AN OPEN FIELD AND LOOK FOR THE
                GIANT SMOKING CRATER! OUR COURIERS DON’T USE DOORS, THEY USE BALLISTIC TRAJECTORIES! WHO CARES ABOUT SAFETY? NOT TORGUE!</p>
            <div className="modalBtns">
                <button className='declineBtn' onClick={onClose}>I AM NOT BRUTAL ENOUGH</button>
                <button className='acceptBtn' onClick={onAccept}>I ACCEPT THE RISK OF EXPLODING MYSELF</button>
            </div>
        </dialog>
        </div>

    );
}
