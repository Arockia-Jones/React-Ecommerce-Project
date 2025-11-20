import React, { useState } from "react";
import './Navbar.css';
import { Link } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../ShopContext";

function Navbar() {

  const [menu, setMenu] = useState("shop");
  const{getTotalCartItems}=useContext(ShopContext);

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src="/assets/logo.png" alt="logo"/>
        <p>SHOPPER</p>
      </div>

      <ul className="nav_menu">
        <li onClick={() => setMenu("shop")}> <Link style={{textDecoration:"none"}}to='/'> Shop </Link> {menu==="shop" ? <hr/> : null}</li>
        <li onClick={() => setMenu("mens")}><Link style={{textDecoration:"none"}} to='/mens'> Men </Link> {menu==="mens" ? <hr/> : null}</li>
        <li onClick={() => setMenu("womens")}><Link style={{textDecoration:"none"}} to='/womens'> Women </Link> {menu==="womens" ? <hr/> : null}</li>
        <li onClick={() => setMenu("kids")}><Link style={{textDecoration:"none"}} to='/kids'> Kids </Link> {menu==="kids" ? <hr/> : null}</li>
      </ul>

      <div className="nav-login-cart">
       <Link to='/login'><button>Login</button></Link>
       <Link to='/cart'><img src="/assets/cart_icon.png" alt="cart" /></Link>
        
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
}

export default Navbar;




































































// import React from "react";
// import "./Navbar.css";

// function Navbar() {

//     const[menu,setMenu]=useState("shop");
//   return (
//     <div className="navbar">
//       <div className="nav_logo">
//         <img src="/assets/logo.png" alt="logo" />
//          <p>SHOPPER</p>
//     </div>
//         <ul className="nav_menu">
//             <li onClick={(setMenu("shop"))}>Shop {menu==="shop"? <hr/>:<></>}</li>
//             <li onClick={(setMenu("mens"))}>Men {menu==="mens"? <hr/>:<></>}</li>
//             <li> onClick={(setMenu("womens"))}Women {menu==="womens"? <hr/>:<></>}</li>
//             <li onClick={(setMenu("kids"))}>Kids {menu==="kids"? <hr/>:<></>}</li>

//         </ul>

//         <div className="nav-login-cart">
//             <button>Login</button>
//             <img src="/assets/cart_icon.png" alt="cart" />
//             <div className="nav-cart-count">0</div>
//         </div>
//     </div>
//   );
// }

// export default Navbar;
