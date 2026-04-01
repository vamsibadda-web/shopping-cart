import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";

function ProductList() {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useContext(CartContext);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const selectedCategory = params.get("category");

    let url = "https://fakestoreapi.com/products";

    if (selectedCategory) {
      url = `https://fakestoreapi.com/products/category/${selectedCategory}`;
    }

    axios
      .get(url)
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log("Error:", err);
      });
  }, [location.search]);

  return (
    <div className="min-h-screen bg-gray-50 font-serif">

       <div className="flex justify-between items-center px-6 py-4 bg-white border-b">
        <h1
          className="text-2xl font-semibold cursor-pointer"
          onClick={() => navigate("/")}
        >
          Products
        </h1>

        <div className="flex gap-6 items-center">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/products")}>All Products</button>
          <button onClick={() => navigate("/cart")}>
            Cart: {totalItems} items
          </button>
        </div>
      </div>

      
      <div className="px-6 mt-6">
        <button
          onClick={() => navigate(-1)}
          className="border px-4 py-2 text-sm hover:bg-black hover:text-white"
        >
          ← Back
        </button>
      </div>

      
      <h1 className="text-2xl font-semibold px-6 mt-4 mb-6">
        Product List
      </h1>

      
      <div className="px-6 pb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {products.length === 0 ? (
          <h2 className="col-span-full text-center text-xl mt-10">
            No Products Found
          </h2>
        ) : (
          products.map((p) => (
            <div
              key={p.id}
              className="bg-white border rounded-xl p-4 flex flex-col shadow-sm hover:shadow-md transition"
            >
              <div className="h-40 flex items-center justify-center mb-4">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full object-contain"
                />
              </div>

              
              <h3 className="text-sm font-medium mb-2 line-clamp-2">
                {p.title}
              </h3>

              
              <div className="flex-grow"></div>

              
              <div>
                <p className="text-lg font-semibold mb-3">
                  ₹ {p.price}
                </p>

                <button
                  onClick={() => navigate(`/product/${p.id}`)}
                  className="w-full border py-2 hover:bg-black hover:text-white transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
}
export default ProductList;