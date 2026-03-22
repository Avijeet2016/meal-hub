import React from 'react';
import './Food.css';

const Food = ({food}) => {
    return (
        <div className='card'>
            <img src={food.strMealThumb} alt="" />
            <h2>{food.strMeal}</h2>
            <button>Add to Cart</button>
        </div>
    );
};

export default Food;