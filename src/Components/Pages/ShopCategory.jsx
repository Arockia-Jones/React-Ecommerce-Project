import "./CSS/ShopCategory.css";
import { ShopContext } from './Context/ShopContext';
import { useContext } from 'react';
import Item from '../Item/Item';

const ShopCategory = ({ banner, category }) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="shop-category">
      <img className="shopcategory-banner" src={banner} alt="" />

      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1 - 12</span> out of 36 products
        </p>

        <div className="shopcategory-sort">
          Sort by <img src="/assets/dropdown_icon.png" alt="" />
        </div>
      </div>

      <div className="shopcategory-products">
        {all_product.map((item, i) => {
          if (category === item.category) {
            return (
              <Item 
                key={i}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            );
          }
          else {
            return null;
          }
        })}
      </div>
      <div className="shopcateogory-loadmore">
        Explore more
      </div>
    </div>
  );
};

export default ShopCategory;












































































// import "./CSS/ShopCategory.css";
// import { ShopContext } from './Context/ShopContext';
// import { useContext } from 'react';
// import Item from '../Item/Item';

// const ShopCategory = ({banner, category}) => {
//   const { all_product } = useContext(ShopContext);

//   return (
//     <div className="shop-category">
//       <img src={banner} alt="" />
//       <div className="shopcategory-indexSort">
//         <p>
//           <span>Showing 1 - 12</span> out of 36 products
//         </p>
//         <div className="shopcategory-sort">
//           Sort by <img src="/assets/dropdown_icon.png" alt="" />
//         </div>
//        </div>
//       <div className="shopcategory-products">
//           {all_product
//             .filter(item => item.category === category)
//             .map((item, i) => {
//               return <Item key={item.id || i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />;
//             })}
//       </div>
//     </div>
//   );
// };

// export default ShopCategory;


























// import "./CSS/ShopCategory.css";
// import { ShopContext } from './Context/ShopContext';
// import { useContext } from 'react';
// import Item from '../Item/Item';

// const ShopCategory = ({ banner, category }) => {
//   const { all_product } = useContext(ShopContext);

//   return (
//     <div className="shop-category">
//       <img src={banner} alt="" />

//       <div className="shopcategory-indexSort">
//         <p>
//           <span>Showing 1 - 12</span> out of 36 products
//         </p>
//         <div className="shopcategory-sort">
//           Sort by <img src="/assets/dropdown_icon.png" alt="" />
//         </div>
//       </div>

//       <div className="shopcategory-products">
//         {all_product.map((item, i) => {
//           if (category === item.category) {
//             return (
//               <Item
//                 key={i}
//                 id={item.id}
//                 name={item.name}
//                 image={item.image}
//                 new_price={item.new_price}
//                 old_price={item.old_price}
//               />
//             );
//           }
//           return null;
//         })}
//       </div>
//     </div>
//   );
// };

// export default ShopCategory;






















































