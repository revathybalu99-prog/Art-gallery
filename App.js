import React from "react";
import {BrowserRouter as Router,Routes,Route}from "react-router-dom";
import Header from './components/header';
import Footer from "./components/footer";
import Home from "./Home";
import Portrait from "./Portrait";
import Nature from "./Nature";
import HandMade from "./Handmade";
import Login from "./Login";
import Signin from "./Signup";
import Card from "./Card";
import AddToCart from "./Addtocart";
import ProductPage from "./Addtocart";
import CartPage from "./Cart";
import { CartProvider } from "./Cartcontext";
import RRR from "./sample";

function App(){
  return(
    <>
    <CartProvider>
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/portrait" element={<Portrait/>}/>
        <Route path="/nature" element={<Nature/>}/>
        <Route path="/handmade" element={<HandMade/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Signup" element={<Signin/>}/> 
        <Route path="RRR" element={<RRR/>}/>
        {/* <Route path="/Addtocart" element={<Card/>}/>
        <Route path="cart" element={<AddToCart/>}/>
         */}

         <Route path="/product" element={<ProductPage/>}/>
         <Route path="/cart" element={<CartPage/>}/>
              
      </Routes>
       <Footer/> 
    </Router>
    </CartProvider>
    </>
  )
}
export default App;


