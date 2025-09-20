import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const ListProduct = () => {
  const [products] = useState([
    {
      id: 1,
      name: "Điện thoại iPhone 15 Pro",
      price: "30.000.000 VND",
      image: "/image/iphone-15-pro-max-blue-thumbnew-600x600.jpg",
    },
    {
      id: 2,
      name: "Điện thoại OPPO Reno11 5G",
      price: "10.600.000 VND",
      image: "/image/oppo-reno-11-pro-xam-thumb-600x600.jpg",
    },
    {
      id: 3,
      name: "Điện thoại vivo Y17s",
      price: "3.300.000 VND",
      image: "/image/vivo-y17s-xanh-duong-1-750x500.jpg",
    },
    {
      id: 4,
      name: "Điện thoại Nokia 8210 4G",
      price: "3.300.000 VND",
      image: "/image/nokia-g8210-4g-1-750x500.jpg",
    },
  ]);

  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("name") || "");

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleSearch = () => {
    setSearchParams({ name: search });
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>List Product</h2>
      <input
        type="text"
        placeholder = "Tìm kiếm theo tên" className="placehoder"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Tìm kiếm</button>

      <div
        style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 20 }}
      >
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              borderRadius: 8,
              width: 200,
              textAlign: "center",
            }}
          >
            <img src={p.image} alt={p.name} width="150" />
            <h4>{p.name}</h4>
            <p>{p.price}</p>
            <Link to={`/product/${p.id}`}>
              <button>Xem chi tiết</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
    
  );
};

export default ListProduct;
