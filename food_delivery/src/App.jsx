import React, { useState } from "react";
import Navbar from "./components/navbar/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Cart from "./pages/Cart/Cart";
import Footer from "./components/footer/Footer";
import LoginPopUp from "./components/loginPopUp/LoginPopUp";

function App() {

  const [showLogin,setshowLogin] = useState(false);
  return (
    <div>
      {showLogin?<LoginPopUp setshowLogin={setshowLogin} />:<></>}
      <div className="app">
        <Navbar setshowLogin={setshowLogin}/>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
