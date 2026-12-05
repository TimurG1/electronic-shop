import PropTypes from "prop-types";
import { products } from "../data/data";

// jsx
ProductCard.propTypes = {
  product: {
    image: PropTypes.string,
    isNew: PropTypes.bool,
    name: PropTypes.string,
    inStock: PropTypes.bool,
    price: PropTypes.number,
  },
};

// tsx
// type ProductCardType = {
//   props: {
//     image: string,
//     isNew: bool,
//     name: string,
//     inStock: bool,
//     price: number
//   },
// };

// export function ProductCard({ props } : {props : ProductCardType})
export function ProductCard({ product }) {
  return (
    <li className="card">
      <img src={product.image} alt="" className="card-img" />
      {product.isNew && <span className="card-new">New</span>}
      <h3 className="card-title">{product.name}</h3>
      {product.discount === 0 ? (
        <span className="card-price">${product.price}</span>
      ) : (
        <>
          <span className="card-discount">-{product.discount}%</span>
          <div className="card-wrap">
            <span className="card-price old-price">${product.price}</span>
            <span className="card-price new-price">
              ${product.price - product.price * (product.discount / 100)}
            </span>
          </div>
        </>
      )}

      <button className="card-btn" disabled={!product.inStock}>
        В корзину
      </button>
    </li>
  );
}
