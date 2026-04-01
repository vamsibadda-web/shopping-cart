import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext"; // ✅ correct path

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  if (!product) {
    return (
      <h2 className="text-center mt-10 text-xl">
        Loading...
      </h2>
    );
  }

  return (
    <div className="p-6 font-serif min-h-screen bg-gray-50">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 border px-4 py-2 hover:bg-black hover:text-white"
      >
        ← Back
      </button>
      <div className="bg-white rounded-xl shadow-md p-6 grid md:grid-cols-2 gap-8">

        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-64 object-contain"
          />
        </div>
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          <p className="text-2xl font-semibold mb-6">
            ₹ {product.price}
          </p>

          <button
            onClick={() => {
              addToCart(product);
              alert("Item added to cart ✅");
            }}
            className="border py-3 hover:bg-black hover:text-white transition"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}
export default ProductDetails;