import data from "./assets/products.json";
import "./Products"
import Products from "./Products";
import "./home.css"
const Home = () => {
  return (
    <div className="box">
      {
       data.map(currproduct => (
       <Products key={currproduct.id}  Product={currproduct} />))
      }
    </div>
  )
}

export default Home
