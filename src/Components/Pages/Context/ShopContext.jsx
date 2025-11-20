// import React, { createContext } from "react";
// import all_product from "../../../assets/all_product.js";

// export const ShopContext = createContext(null);

// const ShopContextProvider = ({ children }) => {
//   const contextValue = { all_product };

//   return (
//     <ShopContext.Provider value={contextValue}>
//       {children}
//     </ShopContext.Provider>
//   );
// };

// export default ShopContextProvider;



































// import React, {createContext} from "react";
// import all_product from "../../../../public/assets/all_product.js";

// export const ShopContext = createContext(null);

// const getDefaultCart = ()=>{
//         let cart = {}
//         for(let index = 0; index < all_product.length; index++){
//             cart[index] = 0;
//         }
//         return cart;
//     }

// const ShopContextProvider = ({children,cartItems}) => {

//     const[cartItems, setCartItems] = useState(getDefaultCart());

//     const contextValue = {all_product, cartItems};

//     console.log(cartItems);


    

    
//     return (
//         <ShopContext.Provider value={contextValue}>
//             {children}
//         </ShopContext.Provider>
//     );
// };

// export default ShopContextProvider;










import React, { createContext, useState } from "react";
import all_product from "../../../../public/assets/all_product.js";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {};
    for (let index = 0; index < all_product.length+1; index++) {
        cart[index] = 0;
    }
    return cart;
};

const ShopContextProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState(getDefaultCart());

   

    const addToCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        console.log(cartItems);
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    };



    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = all_product.find((product) => product.id === Number(item));
                totalAmount += itemInfo.new_price * cartItems[item];
            }
        }
        return totalAmount;
    }; 


    const getTotalCartItems = () => {
        let totalItem = 0;
        for (const item in cartItems)
     {
            if (cartItems[item] > 0) 
            {
                totalItem += cartItems[item];
            }
        }
        return totalItem;
    };
           



     const contextValue = { getTotalCartItems,all_product,getTotalCartAmount, cartItems, addToCart, removeFromCart };

    return (
        <ShopContext.Provider value={contextValue}>
            {children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
