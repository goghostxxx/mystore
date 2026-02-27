import React from "react";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart } = useShop();
  const navigate = useNavigate();

  if (cart.length === 0)
    return (
      <div className="p-4 dark:text-white text-center">
        Your cart is empty.
      </div>
    );

  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4 dark:text-white">Shopping Cart</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cart.map((product) => (
          <div key={product.id} className="relative">
            <ProductCard product={product} />
            <button
              className="absolute top-1 right-1 text-red-500 text-xl"
              onClick={() => removeFromCart(product.id)}
            >
              &times;
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col md:flex-row justify-between items-center">
        <div className="text-xl font-bold dark:text-white mb-4 md:mb-0">
          Total: ${total}
        </div>
        <button
          onClick={() => navigate("/checkout")}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded transition"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;