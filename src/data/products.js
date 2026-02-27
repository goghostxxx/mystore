const clothingImages = Object.values(
  import.meta.glob("../assets/images/clothing/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  })
);

const electronicsImages = Object.values(
  import.meta.glob("../assets/images/electronics/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  })
);

const accessoriesImages = Object.values(
  import.meta.glob("../assets/images/accessories/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  })
);

const footwearImages = Object.values(
  import.meta.glob("../assets/images/footwear/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  })
);

const randomRating = () => +(Math.random() * (5 - 3.5) + 3.5).toFixed(1);
const randomStock = () => Math.floor(Math.random() * 20) + 5;
const generateSlug = (name) => name.toLowerCase().replace(/\s+/g, "-");

const clothingNames = [
  "Premium Face-Cap",
  "Slim Fit Dinner Dress",
  "Casual Body-Fit",
  "Classic Gown",
  "Oversized Jacket",
  "Urban Street Jean",
  "Originals T-Shirt",
  "Hoodie",
  "Plain Tees",
  "Summer Jacket",
];

const electronicsNames = [
  "Digital Cam",
  "Sony Camera",
  "Apple Airpods",
  "Handy Cam",
  "Wireless Bluetooth Headphones",
  "Iphone",
  "Apple Macbook",
  "Smart Android Phone",
  "Sony Noise Cancelling Headphones",
  "Xbox Pads",
];

const accessoriesNames = [
  "Gold-Plated Earring",
  "Stones Earring",
  "Stylish Sunglasses",
  "Wristwatch",
  "Bracelet Set",
  "Fashion Chain Necklace",
  "Sunglasses",
  "Pendant With Chain",
  "Fashion Glasses",
  "Gold Necklace",
];

const footwearNames = [
  "Nike",
  "Leather Loafers",
  "High-Top Trainers",
  "Air-force Sneakers",
  "Chelsea Boots",
  "Canvas Shoes",
  "Formal Dress Shoes",
  "Slip-On Sneakers",
  "Sports Trainers",
  "Casual Sneakers",
];

const defaultColors = ["Red", "Blue", "Green", "Black", "White"];
const defaultSizes = ["S", "M", "L", "XL"];

const createProducts = (images, names, category) => {
  return images.map((image, index) => {
    const name = names[index % names.length];
    const price = Math.floor(Math.random() * (300 - 50 + 1)) + 50;

    return {
      id: `${category}-${index + 1}`,
      name,
      slug: generateSlug(name) + `-${index + 1}`,
      price,
      formattedPrice: `₦${price.toLocaleString()}`,
      category,
      image,
      rating: randomRating(),
      stock: randomStock(),
      isNew: index < 2,
      isFeatured: index % 5 === 0,
      description:
        "High-quality product designed for durability, comfort, and modern style.",
      colors: defaultColors,
      sizes: defaultSizes,
    };
  });
};

export const products = [
  ...createProducts(clothingImages, clothingNames, "Clothing"),
  ...createProducts(electronicsImages, electronicsNames, "Electronics"),
  ...createProducts(accessoriesImages, accessoriesNames, "Accessories"),
  ...createProducts(footwearImages, footwearNames, "Footwear"),
];