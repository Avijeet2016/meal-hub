import React, { use, useState } from "react";
import Food from "./Food";
import "./Food.css";
import Cart from "../Cart/Cart";
import { ToastContainer, toast } from "react-toastify";

const Foods = ({foodDataRes}) => {

  const data = use(foodDataRes);
  const foods = data.meals;

  const [cart, setCart] = useState([]);

  const addToCart = (foodData) => {
    setCart([...cart, foodData]);
  }
  
  const orderFood = () => {
    setCart([]);
    toast("Order Successful");
  }

  return (
    <div className="food-container-parent">
      <div className="food-container">
        {foods.map((food) => (
          <Food addToCart={addToCart} food={food}></Food>
        ))}
      </div>
      <div className="cart">
        <h2>Cart</h2>
        <Cart cart={cart}></Cart>
        <button onClick={() => orderFood()}>Order</button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Foods;
