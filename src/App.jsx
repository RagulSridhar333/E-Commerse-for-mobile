import Header from "./header"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./Home";
import Viewcart from "./Viewcart";
import { useState , createContext} from "react";
export const cartContext = createContext();


const App = () => {

  const [cart , setCart] = useState([]);


  return (
    
   <cartContext.Provider value={{cart , setCart}}>
   <BrowserRouter>
   <Header/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/cart" element={<Viewcart />}/>
      </Routes>
   </BrowserRouter>
   </cartContext.Provider>
  )
}

export default App
