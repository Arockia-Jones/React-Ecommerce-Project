import React from "react";
import Navbar from "./Components/Pages/Context/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./Components/Pages/Shop";
import ShopCategory from "./Components/Pages/ShopCategory";
import Product from "./Components/Pages/Product";
import Cart from "./Components/Pages/Cart";
import LoginSignup from "./Components/Pages/LoginSignup";
import Footer from "./Components/NewCollections/Footer/Footer";



function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/mens"   element={<ShopCategory banner="/assets/banner_mens.png" category="men" />} />
        <Route path="/womens" element={<ShopCategory banner="/assets/banner_women.png" category="women" />} />
        <Route path="/kids"   element={<ShopCategory banner="/assets/banner_kids.png" category="kid" />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product/:productId" element={<Product />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginSignup />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
















/* <Route path="/mens" element={<ShopCategory banner = "/assets/men_banner.png" category="men" />} />
        <Route path="/womens" element={<ShopCategory  banner = "/assets/women_banner.png" category="women" />} />
        <Route path="/kids" element={<ShopCategory banner = "/assets/kid_banner.png" category="kid" />} /> */



















































// import React from "react";
// import Navbar from "./Components/Pages/Context/Navbar/Navbar";
// import { BrowserRouter,Routes,Route } from "react-router-dom";
// import Shop from "./Components/Pages/Shop";
// import ShopCategory from "./Components/Pages/ShopCategory";
// import Product from "./Components/Pages/Product";
// import Cart from "./Components/Pages/Cart";
// import LoginSignup from "./Components/Pages/LoginSignup";


// function App() {
//   return (

//     <div>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Shop/>} />
//           <Route path="/mens" element={<ShopCategory category="men"/>} />
//           <Route path="/womens" element={<ShopCategory category="women"/>} />
//           <Route path="/kids" element={<ShopCategory category="kid"/>} />
//           <Route path="/product" element={<Product/>} />
//           <Route path=":productId" element={<Product/>} />
//           <Route path="/cart" element={<Cart/>} />
//           <Route path="/login" element={<LoginSignup/>} />
//        </Routes>
//       </BrowserRouter>
      
//     </div>
//   );
// }

// export default App;







