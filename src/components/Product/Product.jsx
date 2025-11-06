import React from 'react';
import { Link } from "react-router-dom";

const Product = ({product}) => {
    const{_id,title,price_min,price_max,image}=product
    return (
      <div className="card bg-base-100 max-w-96 shadow-sm mb-5 w-full mx-auto">
  <figure className="px-10 pt-10">
    <img
      src={image}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body ">
    <h2 className="card-title">{title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <p>price: {price_min} -{price_max}</p>
    <div className="card-actions">
      <Link to={`/productDetail/${_id}`} className="btn btn-primary w-full">Buy Now</Link>
    </div>
  </div>
</div>
    );
};

export default Product;