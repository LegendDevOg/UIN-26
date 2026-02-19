import { useState } from 'react';

function ShoppingItem({ vareNavn, antal, kjopt }) {
    const [currentAntal, setAntal] = useState(antal);
    const [currentKjopt, setKjopt] = useState(kjopt);

    function handleChangeAntal(event) {
        setAntal(Math.max(1, Number(event.target.value)));
    }
    function handleChangeKjopt(event) {
        setKjopt(event.target.checked);
    }
    return (
        <li style={{ listStyle: 'none' }}>
            <input type="checkbox" checked={currentKjopt} onChange={handleChangeKjopt} /> {vareNavn}
            <input type="number" min="1" value={currentAntal} onChange={handleChangeAntal} />
        </li>
    );
}

export default ShoppingItem;