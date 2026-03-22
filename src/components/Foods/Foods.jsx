import React, { use } from 'react';
import Food from './Food';
import './Food.css';

const Foods = ({foodDataRes={foodDataRes}}) => {
    // console.log(foodDataRes);
    const data = use(foodDataRes);
    const foods = data.meals;
    // console.log(foods);
    return (
        <div className='food-container'>
            {
                foods.map(food => <Food food={food}></Food>)
            }
        </div>
    );
};

export default Foods;