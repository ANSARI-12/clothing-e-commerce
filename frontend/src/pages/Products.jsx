import React, { useEffect, useState } from "react";
import api from "../services/api";
import ProductCart from "../components/ProductCart";
import Filters from "../components/Filters";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    size: "",
  });

  useEffect(() => {
    const load = async () => {
      const res = await api.get("/products", { params: filters });
      setProducts(res.data.products || res.data || []);
    };
    load();
  }, [filters]);

  return (
    <div>
      <h2>Products</h2>
      <Filters filters={filters} setFilters={setFilters} />
      <div className="grid">
        {products.map((p) => (
          <ProductCart key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Products;
