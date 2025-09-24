import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Headers from "./components/Header";
import Meals from "./components/Meals";
import OrderHistory from "./components/OrderHistory";
import { CartContextProvider } from "./context/CartContext";
import { UserProgressContextProvider } from "./context/UserProgressContext";

function App() {
  return (
    <>
    <UserProgressContextProvider>

    <CartContextProvider>
      <Headers />
      <Meals />
      <Cart />
      <Checkout />
      <OrderHistory />
    </CartContextProvider>
    </UserProgressContextProvider>
    </>
  );
}

export default App;
