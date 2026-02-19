import ShoppingItem from './ShoppingItem';

function ShoppingList({ items }) {
    return (
        <ul style={{ listStyle: 'none' }}>
            {items.map((item) => (
                <ShoppingItem
                    key={item.id}
                    vareNavn={item.vareNavn}
                    antal={item.antal}
                    kjopt={item.kjopt}
                />
            ))}
        </ul>
    );
}
export default ShoppingList;