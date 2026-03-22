import React from 'react';
import './Navbar.css';
import navImg from '../../assets/food.jpg';

const Navbar = () => {
    return (
        <nav className='nav-container'>
            <div className='nav-left'>
                <img src={navImg} alt="" />
                <h3>Meal Hub</h3>
            </div>
            <div className='nav-right'>
                <p>Home</p>
                <p>About</p>
                <p>Contact</p>
                <p>Order</p>
                <p>Services</p>
                <p>Blogs</p>
            </div>
        </nav>
    );
};

export default Navbar;