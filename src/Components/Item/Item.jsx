import './Item.css';
import { Link } from 'react-router-dom';

function Item({ image, name, new_price, old_price, id }) {
    return (
        <div className="item">
           <Link to={`/product/${id}`}> <img onClick={() => window.scrollTo(0, 0)} src={image} alt="" /></Link>
            <p>{name}</p>

            <div className="item-prices">
                <div className="item-price-new">
                    ${new_price}
                </div>

                <div className="item-price-old">
                    <del>${old_price}</del>
                </div>
            </div>
        </div>
    );
}

export default Item;











































































// import './Item.css';

// function Item({image,name,price,new_price,old_price}) {
//     return (
//         <div className="item">
//             <img src={image} alt="" />
//             <p>{name}</p>
//             <p>{price}</p>
//             <div className="item-prices">
//                 <div className="item-price-new">
//                     ${new_price}
//                 </div>

//                 <div className="item-price-new">

//                     ${old_price}
//                 </div>


//             </div>
            
//         </div>
//     );
// }
// export default Item;























































// import './Item.css';

// function Item(props) {
//     return (
//         <div className="item">
//             <img src={props.image} alt="" />
//             <p>{props.name}</p>
//             <p>{props.price}</p>
//             <div className="item-prices">
//                 <div className="item-price-new">
//                     {props.new_price}
//                 </div>

//                 <div className="item-price-new">

//                     {props.old_price}
//                 </div>


//             </div>
            
//         </div>
//     );
// }
// export default Item;