import { useEffect, useState ,useContext } from "react"
import "./viewcart.css"
import { cartContext } from "./App";
const Viewcart = () => {
 
  const {cart, setCart} = useContext(cartContext)

  const [total , setTotal] = useState(0);
  useEffect(()=>{
    setTotal(cart.reduce((acc,cur)=> acc+parseInt(cur.price),0));
  },[cart]);

  const deleteItem = (item)=>{
     setCart(cart.filter((c)=>c.id !== item.id));
  }
  return (
    <>   
    <h1 className="head">Cart Items</h1>
    {
      cart.map((item)=>(
          <div className="cart-container">
           <div className="img-box">
            <img src={item.image} alt="" />
          </div>
      <div className="details">
        <h1>Model : {item.name}</h1>
        <h2>Brand : {item.brand}</h2>
        <h2>Price : {item.price}</h2>
      </div>
      <div className="remove">
        <button onClick={()=>deleteItem(item)}><ion-icon name="trash-sharp"></ion-icon></button>
      </div>
    </div>
      ))
    }
    {total != 0 && <div className="total">
      <h1>Total Amount : {total}</h1>
      <button className="order">Place Order</button>
    </div>}
    </>
  )
}

export default Viewcart
