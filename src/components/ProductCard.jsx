import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist } = useShop();

  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition dark:bg-gray-700 dark:border-gray-600 dark:text-white flex flex-col justify-between">
      <Link to={`/product/${product.id}`} className="flex-1">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded"
        />
        <h3 className="mt-2 font-bold">{product.name}</h3>
        <p className="text-gray-600 dark:text-gray-300">${product.price}</p>
      </Link>

      <div className="mt-2 flex gap-2">
        <button
          className="flex-1 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition dark:text-white"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
        <button
          className="flex-1 bg-pink-500 text-white px-3 py-1 rounded hover:bg-pink-600 transition dark:text-white"
          onClick={() => addToWishlist(product)}
        >
          Wishlist
        </button>
      </div>
    </div>
  );
};

export default ProductCard;