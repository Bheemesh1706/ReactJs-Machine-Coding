import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";

const Products = () => {

  const [productList, setProductList] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products").then((value) => { return value.json(); }).then((result) => {
      setProductList(result?.products || []);
    });
  }, []);

  return (
    <div className="products">
      <h2>Product List</h2>
      {productList.length > 0 ?
        <div className="product-list">
        {
          productList?.map((product) =>
            <div className="product-card" key={`products-${product.id}`}>
              <img className="product-image" src={product.images[0]} />
              <h5>{product.title}</h5>
              <p className="product-info">
                {product.description}
              </p>
              <Link className="view-more" to={`/products/${product.id}`}>View More</Link>
            </div>)
        }
      </div> : <p>Loading</p>
      }
    </div>
  );
};

export default Products;