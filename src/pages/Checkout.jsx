import React, { useState } from "react";
import { useShop } from "../context/ShopContext";

const Checkout = () => {
const { cart, clearCart } = useShop();
const [formData, setFormData] = useState({
name: "",
email: "",
address: "",
phone: "",
cardNumber: "",
expiry: "",
cvv: "",
});
const [orderConfirmed, setOrderConfirmed] = useState(false);

const handleChange = (e) => {
const { name, value } = e.target;
setFormData((prev) => ({ ...prev, [name]: value }));
};

const handleSubmit = (e) => {
e.preventDefault();
setOrderConfirmed(true);
clearCart();
};

if (cart.length === 0 && !orderConfirmed) {
return (
    <div className="p-4 text-center dark:text-white">
    Your cart is empty. Add items to checkout.
    </div>
);
}

return (
<div className="max-w-3xl mx-auto p-4">
    <h1 className="text-3xl font-bold mb-6 dark:text-white">Checkout</h1>

    {orderConfirmed ? (
    <div className="p-6 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-100 rounded text-center">
        <h2 className="text-2xl font-semibold mb-2">Order Confirmed Successfully!</h2>
        <p>Thank you for your purchase. Your order is being processed.</p>
    </div>
    ) : (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4">
        <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="p-2 border border-gray-300 dark:border-gray-600 rounded flex-1 dark:bg-gray-700 dark:text-white"
        />
        <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-2 border border-gray-300 dark:border-gray-600 rounded flex-1 dark:bg-gray-700 dark:text-white"
        />
        </div>

        <input
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        required
        className="p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
        />
        <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        required
        className="p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
        />

        <div className="flex flex-col md:flex-row gap-4">
        <input
            type="text"
            name="cardNumber"
            placeholder="Card Number"
            value={formData.cardNumber}
            onChange={handleChange}
            required
            className="p-2 border border-gray-300 dark:border-gray-600 rounded flex-1 dark:bg-gray-700 dark:text-white"
        />
        <input
            type="text"
            name="expiry"
            placeholder="Expiry (MM/YY)"
            value={formData.expiry}
            onChange={handleChange}
            required
            className="p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
        />
        <input
            type="text"
            name="cvv"
            placeholder="CVV"
            value={formData.cvv}
            onChange={handleChange}
            required
            className="p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
        />
        </div>

        <button
        type="submit"
        className="mt-4 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded transition"
        >
        Confirm Order
        </button>
    </form>
    )}
</div>
);
};

export default Checkout;