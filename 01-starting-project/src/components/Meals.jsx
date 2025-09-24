import { useContext, useEffect, useState } from "react";
import Button from "./UI/Button";
import CartContext from "../context/CartContext"; // ✅ fix path here

export default function Meals() {
  const [loadedMeals, setLoadedMeals] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMeals() {
      try {
        const response = await fetch("http://localhost:3000/meals");
        if (!response.ok) {
          throw new Error("Failed to fetch meals");
        }
        const meals = await response.json();
        setLoadedMeals(meals);
      } catch (err) {
        setError(err.message || "Something went wrong");
      }
    }

    fetchMeals();
  }, []);

  const cartCtx = useContext(CartContext);

  function handleAddMealToCart(meal) {
    cartCtx.addItem({ ...meal, quantity: 1 });
  }

  function handleIncrease(meal) {
    cartCtx.addItem({ ...meal, quantity: 1 }); // increase by 1
  }

  function handleDecrease(meal) {
    cartCtx.removeItem(meal.id); // assumes your CartContext has removeItem
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <ul id="meals">
      {loadedMeals.map((meal) => (
        <li key={meal.id} className="meal-item">
          <article>
            <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
            <div>
              <h3>{meal.name}</h3>
              <p className="meal-item-price">${meal.price}</p>
              <p className="meal-item-description">{meal.description}</p>
            </div>

            <div className="meal-item-action flex flex-col gap-2">
         
              <Button onClick={() => handleAddMealToCart(meal)}>
                Add to cart
              </Button>
              <div className="add-remove-btn flex gap-2 mt-2">
                <Button onClick={() => handleDecrease(meal)}>-</Button>
                <Button onClick={() => handleIncrease(meal)}>+</Button>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
