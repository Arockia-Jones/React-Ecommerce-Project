import './Breadcrum.css'


function Breadcrum({product}) {
    const {name} = product
    return (
        <div className="breadcrum">
            HOME <img src="/assets/breadcrum_arrow.png" alt="Right-pointing arrow separator" /> SHOP <img src="/assets/breadcrum_arrow.png" alt="Right-pointing arrow separator" /> {product.category} <img src="/assets/breadcrum_arrow.png" alt="Right-pointing arrow separator" /> {product.name}
        </div>
    );
}
export default Breadcrum;