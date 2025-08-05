import { Link } from 'react-router-dom';
import"./header.css";
import { useContext , useEffect } from 'react';
import { cartContext } from "./App";
const Header = () => {
  const {cart } = useContext(cartContext)

  
  return (
    <div className="header-container">
        <div className="header-title">
             <h1>Mobile World</h1>
        </div>
        <div className="header-nav">
            <ul>
                <Link to={"/"}>Home</Link>
                <Link to={"/cart"}>Cart</Link>
            </ul>
            <div className="cart-icon-wrapper">
              <ion-icon name="cart" ></ion-icon>
              <span className='Cart-badge'>{cart.length}</span>
         </div>
        </div>
    </div>
  )
}

export default Header
