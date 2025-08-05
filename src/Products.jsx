import {  useContext } from "react";
import "./products.css"
import { cartContext } from "./App";

const Products = ({Product}) => {
   const {cart , setCart} = useContext(cartContext)
  const addCart = ()=>{
    setCart([...cart , Product]);
  }
     
  const removeCart = ()=>{
    setCart(cart.filter((c)=>c.id !== Product.id));
  }

  return (

    <div className='product-container'>
      <div className="image">
        <img src={Product.image} alt="pic"  />
      </div>
      <div className="details">
        <h1> {Product.name}</h1>
        <h2>Brand : {Product.brand}</h2>
        <h2>Price : {Product.price}</h2>
        <h3>RAM : {Product.ram}</h3>
        <h3>ROM : {Product.storage}</h3>
        <h3>Battery : {Product.battery}</h3>
      </div>
      <div className="btn">
       {cart.includes(Product) ? <button className="danger" onClick={removeCart}>Remove from cart</button>: <button onClick={addCart}>Add to cart</button>  }
      </div>
    </div>

  )
}

export default Products
