export default function CartItems({ name,quantity,price,onIncrease,OnDecrease}){
    return(
        <li className="cart-item"> 
            <p>
                {name} - {quantity} x {price}
            </p>
            <p className="cart-item-actions">
                <button onClick={OnDecrease}>-</button>
                <span>{quantity}</span>
                <button onClick={onIncrease}>+</button>
            </p>
        </li>
    )
}