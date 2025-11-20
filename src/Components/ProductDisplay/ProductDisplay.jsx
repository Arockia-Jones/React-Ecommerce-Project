
import './ProductDisplay.css';
import { ShopContext } from '../Pages/Context/ShopContext';
import { useContext } from 'react';

function ProductDisplay({ product }) {
  const { name } = product;

  const{addToCart}=useContext(ShopContext);

  return (
    <div className="productdisplay">

      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>

        <div className="productdisplay-img">
          <img className="productdisplay-main-img" src={product.image} alt="" />
        </div>
      </div>

      <div className="productdisplay-right">
        <h1>{name}</h1>

        <div className="productdisplay-right-stars">
          <img src="/assets/star_icon.png" alt="" />
          <img src="/assets/star_icon.png" alt="" />
          <img src="/assets/star_icon.png" alt="" />
          <img src="/assets/star_icon.png" alt="" />
          <img src="/assets/star_dull_icon.png" alt="" />
        </div>

        <p>(122)</p>

        <div className="productdisplay-right-prices"> 
                <div className="productdisplay-right-price-old">${product.old_price}</div>
                <div className="productdisplay-right-price-new">${product.new_price}</div>
        </div>
            <div className="productdisplay-right-description">
                A comfortable, stylish shirt made from soft, breathable fabric. Designed for everyday wear, it offers a perfect fit, smooth texture, and versatile style suitable for any casual or semi-formal occasion.
            </div>

            <div className="productdisplay-right-size">
                <h1>Select Size</h1>
                <div className="productdisplay-right-sizes">
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
            </div>
            <button onClick={()=> {addToCart(product.id)}}>ADD TO CART</button>
            <p className='productdisplay-right-category'><span>Category : </span>Women , T-Shirt, Crop Top</p>
            <p className='productdisplay-right-category'><span>Tags : </span>Modern, Latest</p>

      </div>

    </div>
  );
}

export default ProductDisplay;




















































































// import './ProductDisplay.css'

// function ProductDisplay ({product}) {
//     const {name}=product;
//     return (
//         <div className="productdisplay">
//             <div className="productdisplay-left">
//                 <div className="productdisplay-img-list">
//                     <img src={product.image} alt="" />
//                     <img src={product.image} alt="" />
//                     <img src={product.image} alt="" />
//                     <img src={product.image} alt="" />
//                 </div>

//                 <div className="productdisplay-img">
//                     <img className="productdisplay-main-img" src={product.image} alt="" />
//                 </div>
//             </div>

//             <div className="productdisplay-right">
//                 <h1>{product.name}</h1>
//                 <div className="productdisplay-right-star">
//                     <img src="/assets/star_icon.png" alt="" />
//                     <img src="/assets/star_icon.png" alt="" />
//                     <img src="/assets/star_icon.png" alt="" />
//                     <img src="/assets/star_icon.png" alt="" />
//                     <img src="/assets/star_dull_icon.png" alt="" />
//                     <p>(122)</p>
//                 </div>
//             </div>
            

//         </div>
//     )
// }

// export default ProductDisplay