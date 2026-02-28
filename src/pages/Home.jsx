import React, { useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const Home = () => {
const [searchQuery, setSearchQuery] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");
const [selectedFilter, setSelectedFilter] = useState("None");

const categories = ["All", ...new Set(products.map((p) => p.category))];

const filteredProducts = products
.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
)
.filter((product) =>
    selectedCategory === "All"
    ? true
    : product.category.toLowerCase() === selectedCategory.toLowerCase()
)
.sort((a, b) => {
    if (selectedFilter === "Price: Low to High") return a.price - b.price;
    if (selectedFilter === "Price: High to Low") return b.price - a.price;
    if (selectedFilter === "Rating") return (b.rating || 0) - (a.rating || 0);
    return 0;
});

const scrollToProducts = (e) => {
e.preventDefault();
const productsSection = document.getElementById("products");
if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
};

return (
<div className="min-h-screen transition-colors duration-500 bg-white dark:bg-gray-900 text-black dark:text-white p-4">
    <header className="bg-gradient-to-r from-blue-200 to-indigo-900 dark:from-gray-800 dark:to-gray-900 text-gray-900 dark:text-white py-48 px-1 text-center rounded-b-lg shadow-md mb-10">
    <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to MyStore</h1>
    <p className="text-lg md:text-xl mb-6">
        Discover the best products at amazing prices. Shop your favorite today!
    </p>

    <a
        href="#products"
        onClick={scrollToProducts}
        className="inline-block bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 dark:hover:bg-gray-600 transition"
    >
        Shop Now
    </a>
    </header>

    <div className="flex flex-col md:flex-row gap-4 mb-6">
    <input
        type="text"
        placeholder="Search products..."
        className="p-2 border border-gray-300 dark:border-gray-600 rounded flex-1 dark:bg-gray-700 dark:text-white"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
    />
    <select
        className="p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
    >
        {categories.map((cat) => (
        <option key={cat} value={cat}>
            {cat}
        </option>
        ))}
    </select>
    <select
        className="p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
        value={selectedFilter}
        onChange={(e) => setSelectedFilter(e.target.value)}
    >
        <option value="None">No Filter</option>
        <option value="Price: Low to High">Price: Low to High</option>
        <option value="Price: High to Low">Price: High to Low</option>
        <option value="Rating">Rating</option>
    </select>
    </div>

    <div
    id="products"
    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
    {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
        ))
    ) : (
        <p className="text-gray-500 dark:text-gray-300 col-span-full">
        No products found.
        </p>
    )}
    </div>
</div>
);
};

export default Home;