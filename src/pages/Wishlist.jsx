import React from "react";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useShop();

  if (wishlist.length === 0)
    return (
      <div className="p-4 dark:text-white text-center">
        Your wishlist is empty.
      </div>
    );

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4 dark:text-white">Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <div key={product.id} className="relative">
            <ProductCard product={product} />
            <button
              className="absolute top-1 right-1 text-red-500 text-xl"
              onClick={() => removeFromWishlist(product.id)}
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;