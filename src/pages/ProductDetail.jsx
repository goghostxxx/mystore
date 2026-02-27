import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useShop } from "../context/ShopContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, addToWishlist, cart, wishlist } = useShop();

  const product = products.find((p) => p.id === id);

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");

  if (!product) {
    return (
      <div className="p-4 text-center dark:text-white">
        Product not found!
      </div>
    );
  }

  const inCart = cart.some((item) => item.id === product.id);
  const inWishlist = wishlist.some((item) => item.id === product.id);

  return (
    <div className="max-w-5xl mx-auto p-4 flex flex-col md:flex-row gap-8 dark:text-white">
      <div className="flex-1">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-cover rounded shadow dark:shadow-gray-700"
        />
      </div>

      <div className="flex-1 flex flex-col gap-4">
        <h1 className="text-3xl font-bold dark:text-white">{product.name}</h1>
        <p className="text-xl text-gray-700 dark:text-gray-300">
          ₦{product.price.toLocaleString()}
        </p>
        <p className="text-gray-600 dark:text-gray-400">{product.description}</p>

        {product.colors?.length > 0 && (
          <div>
            <h2 className="font-semibold mb-1 dark:text-white">Colors:</h2>
            <div className="flex gap-2 flex-wrap">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-3 py-1 border rounded transition ${
                    selectedColor === color
                      ? "border-blue-500 dark:border-blue-400 bg-blue-100 dark:bg-blue-800 text-black dark:text-white"
                      : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Selected Color: <span className="font-medium">{selectedColor}</span>
            </p>
          </div>
        )}

        {product.sizes?.length > 0 && (
          <div>
            <h2 className="font-semibold mb-1 dark:text-white">Sizes:</h2>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 border rounded transition ${
                    selectedSize === size
                      ? "border-blue-500 dark:border-blue-400 bg-blue-100 dark:bg-blue-800 text-black dark:text-white"
                      : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Selected Size: <span className="font-medium">{selectedSize}</span>
            </p>
          </div>
        )}

        <div className="flex gap-4 mt-4 flex-wrap">
          <button
            onClick={() =>
              addToCart({
                ...product,
                selectedColor,
                selectedSize,
              })
            }
            disabled={inCart}
            className={`px-4 py-2 rounded transition ${
              inCart
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-blue-500 hover:bg-blue-600 text-white dark:text-white"
            }`}
          >
            {inCart ? "In Cart" : "Add to Cart"}
          </button>

          <button
            onClick={() =>
              addToWishlist({
                ...product,
                selectedColor,
                selectedSize,
              })
            }
            disabled={inWishlist}
            className={`px-4 py-2 rounded transition ${
              inWishlist
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-pink-500 hover:bg-pink-600 text-white dark:text-white"
            }`}
          >
            {inWishlist ? "In Wishlist" : "Add to Wishlist"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;