import React, { useState, useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";

const ProductDetails = () => {

  const [product, setProduct] = useState({});
  const [error, setError] = useState('');
  const { id } = useParams();
  const location = useLocation();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`).then((value) => { return value.json(); }).then((result) => {
      setProduct(result || {});
    }).catch((err) => {
      setError(err);
    });
  }, []);

  return (
    <div className="product-details">
      {Object.keys(product).length > 0 ?
        <>
          <img className="product-image" src={product?.images[0]} />
          <h5>{product?.title}</h5>
          <p className="product-info">
            {product?.description}
          </p>
          <h5>Price: ${product?.price}</h5>
          <Link className="back-to-products"
            to={`/products`}>
            Back to Products
          </Link>
        </> : <p>Loading</p>}
      {
        error.length > 0 ? <p>{error}</p> : ""
      }
    </div>
  );
};

export default ProductDetails;
