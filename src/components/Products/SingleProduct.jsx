import React from "react";
import { useParams } from "react-router-dom";

const SingleProduct = () => {
  const params = useParams();
  return (
    <div>
      <h2>SingleProduct - {params.id}</h2>
    </div>
  );
};

export default SingleProduct;
