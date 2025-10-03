import React from 'react'

import { Link } from 'react-router-dom'
import'./Landingpage.css'

const Landingpage = () => {
  return (
    <div className='topbar'>
       
        <nav className='navbar'>
          <h2>Lina flower shop</h2>
          <div className='navlinks'>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/Productspage">Products</Link>
          <i className="fi fi-rr-shopping-cart"></i>
          </div>
        </nav>
        <section className='herosection'>
           <h1>Welcome to Lina Flower Shop</h1>
        <p>Select flowers you want.</p>
        <button id="Shop">explore more</button>
        </section>

        <section id="Shop" className="our-best-seller">
        <h2>Our Best Seller Plants</h2>
        <div className="plants">
          <div className="card-plants">
            <img src="https://i.pinimg.com/1200x/c6/75/5f/c6755f2832fb9287dda01b2eeecb2eca.jpg" alt="kalanchoe " height="250" />
            <h3>kalanchoe flowers</h3>
            <p>600 DA</p>
           
          </div>

          <div className="card-plants">
            <img
              src="https://i.pinimg.com/736x/4e/16/9e/4e169e9890be7cab617b6fbd6c3d2bef.jpg"
              alt="tulips"
              height="250"
            />
            <h3>tulips plant</h3>
            <p>1200 DA</p>
          </div>

          <div className="card-plants">
            <img
              src="https://i.pinimg.com/1200x/71/41/39/7141397f1f4bb243d560bf26d818b29e.jpg"
              alt="Hydrangea "
              height="250"
            />
            <h3>Hydrangea flower </h3>
            <p>2000 DA</p>
          </div>

           <div className="card-plants">
            <img
              src="https://i.pinimg.com/736x/58/bc/89/58bc8935f0c018b8b53d6b28a49a943b.jpg"
              alt="Geraniums "
              height="250"
            />
            <h3>Geraniums flower </h3>
            <p>2500 DA</p>
          </div>
        </div>
      </section>
<section className="THELASTSECTION">
  <h2>Get In Touch</h2>
  <p>Have questions? We’d love to hear from you.</p>
  <div>
    <button className="conatctbtn">
       Contact Us
    </button>
  </div>
</section>
<footer>
  <p>© 2025 lina flower shop. All rights reserved.</p>
</footer>

    
    </div>
  )
}

export default Landingpage