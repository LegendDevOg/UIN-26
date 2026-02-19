import { useState } from 'react';
import ShoppingList from './ShoppingList';

function AddForm() {
    const [items, setItems] = useState([
        { id: 1, vareNavn: 'Brød', antal: 1, kjopt: false },
        { id: 2, vareNavn: 'Mel', antal: 1, kjopt: true }
    ]);
    const [nesteId, setNesteId] = useState(3);
    const [vareNavn, setVareNavn] = useState('');
    const [antal, setAntal] = useState('');
    const [feilmelding, setFeilmelding] = useState('');

    function handleChange(event) {
        setVareNavn(event.target.value);
    }

    function handleChangeAntal(event) {
        setAntal(Math.max(1, Number(event.target.value)));
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (vareNavn.trim() === '' && (!antal || antal <= 0)) {
            setFeilmelding('Du må fylle inn både varenavn og antall');
            return;
        }
        if (vareNavn.trim() === '') {
            setFeilmelding('Du må fylle inn et varenavn');
            return;
        }
        if (!antal || antal <= 0) {
            setFeilmelding('Du må fylle inn et gyldig antall');
            return;
        }
        setFeilmelding('');
        setItems([{ id: nesteId, vareNavn, antal, kjopt: false }, ...items]);
        setNesteId(nesteId + 1);
        setVareNavn('');
        setAntal('');
    }

    return (
        <>
            <h1>Handleliste</h1>
            <form onSubmit={handleSubmit}>
                <label>Vare
                    <br />
                    <input
                        type="text"
                        placeholder="Brød..."
                        value={vareNavn}
                        onChange={handleChange} />
                </label>
                <br />
                <label>Antal
                    <br />
                    <input
                        type="number"
                        placeholder="1"
                        value={antal}
                        onChange={handleChangeAntal} />
                </label>
                <br />
                <button type="submit">Legg til</button>
                {feilmelding && <p style={{ color: 'red' }}>{feilmelding}</p>}
                <br />
            </form>
            <ShoppingList items={items} />
        </>
    );
}

export default AddForm;