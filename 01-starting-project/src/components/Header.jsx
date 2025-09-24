import { useContext } from "react";
import logoImg from "../assets/logo.jpg";
import Button from "./UI/Button";
import CartContext from "../context/CartContext";
import UserProgressContext from "../context/UserProgressContext";
export default function Headers() {
  const cartCtx = useContext(CartContext);
  const userProgressCtx = useContext(UserProgressContext);

  const totalCartItems = cartCtx.items.reduce((totalNumberOfItems,item)=>{
    return totalNumberOfItems + item.quantity;
  },0)

  function handleShowCart(){
    userProgressCtx.showCart();
  }
  function handleShowHistory(){
    userProgressCtx.showOrderHistory();
  }

  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="restaurant logo"></img>
        <h1>REACT FOOD APP</h1>
      </div>
      <nav>
      <Button textOnly onClick={handleShowCart}>Cart({totalCartItems})</Button>
      <Button textOnly onClick={handleShowHistory}>History</Button>
      </nav>

    </header>
  );
}
