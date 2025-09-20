import React from "react";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Sản phẩm không tồn tại</h2>;

  return (
    <div style={{ padding: 20 }}>
      <img src={product.image} alt={product.name} width="200" />
      <p>
        <strong>Id:</strong> {product.id}
      </p>
      <p>
        <strong>ProductName:</strong> {product.name}
      </p>
      <p>
        <strong>Price:</strong> {product.price}
      </p>
    </div>
  );
};

export default ProductDetail;
