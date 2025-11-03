"use strict";

function ProductItem({ product, onAddToCart }) {
    return (
      <div className="product-item">
        <img src={product.img} alt={product.name} />
        <h2>{product.name}</h2>
        <p>Price: ${product.price.toFixed(2)}</p>
        <button
          className="button-add-cart"
          data-id={product.id}
          onClick={() => onAddToCart(product.id)}
        >
          Add to Cart
        </button>
      </div>
    );
  }
  
  export default ProductItem;
  