"use client";
import { ShoppingCart } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation"; // Import useRouter for navigation

const productDetails = {
  "oversized-galaxy-hoodie": {
    name: "Oversized Galaxy Hoodie",
    price: "रु 3,600",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie1.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-butterfly-hoodie": {
    name: "Oversized Butterfly Hoodie",
    price: "रु 3,550",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie2.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-royal-dragon-hoodie": {
    name: "Oversized Royal Dragon Hoodie",
    price: "रु 3,900",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie3.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-calm-sun-hoodie": {
    name: "Oversized Calm Sun Hoodie",
    price: "रु 3,800",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie4.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-charm-skeleton-hoodie": {
    name: "Oversized Charm Skeleton Hoodie",
    price: "रु 3,950",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie5.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-geometric-scene-hoodie": {
    name: "Oversized Geometric Scene Hoodie",
    price: "रु 3,400",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie6.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-sunset-vibe-hoodie": {
    name: "Oversized Sunset Vibe Hoodie",
    price: "रु 3,500",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie7.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-aquarius-hoodie": {
    name: "Oversized Aquarius Hoodie",
    price: "रु 3,600",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie8.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-adventurous-hoodie": {
    name: "Oversized Adventurous Hoodie",
    price: "रु 3,700",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie9.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
  "oversized-classic-red-hoodie": {
    name: "Oversized Classic Red Hoodie",
    price: "रु 3,800",
    description: [
      "Unisex",
      "Kangaroo pocket.",
      "Embroidery puffy foam.",
      "Ribbed cuff and waist",
      "Made in Nepal.",
      "100% super soft cotton fleece",
      "Heavyweight fabric",
    ],
    image: "/hoodies/hoodie10.png",
    sizes: ["M", "L", "XL", "XXL"],
  },
};

export default function ProductDetail() {
  const params = useParams();
  const id = params.id;

  const { addToCart } = useCart();

  const router = useRouter();

  const product = productDetails[id];
  if (!product) {
    return <p>Product not find</p>;
  }

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const handleIncrease = () => setQuantity(quantity + 1);
  const handleDecrease = () => setQuantity(quantity > 1 ? quantity - 1 : 1);
  const handleSizeChange = (size) => setSelectedSize(size);

  const handleCheckout = () => {
    addToCart({
      id,
      name: product.name,
      image: product.image,
      price: Number(product.price.replace(/[^0-9.-]+/g, "")),
      size: selectedSize,
      quantity,
    });
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-10 p-4 md:p-10 font-serif">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-auto object-cover rounded-lg"
      />

      <div className="p-4 md:p-10 bg-black text-white shadow-lg rounded-lg">
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
        <p className="text-2xl font-semibold text-green-500 mb-5">
          {product.price}
        </p>

        {/* Size Selection */}
        <div className="mt-5">
          <h2 className="text-medium">Size</h2>
          <div className="flex flex-wrap gap-4 mt-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => handleSizeChange(size)}
                className={`px-6 py-2 rounded-full text-sm ${
                  selectedSize === size
                    ? "bg-stone-500 text-black "
                    : "bg-black text-white border-2 border-white"
                } transition duration-200 cursor-pointer`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="flex flex-col md:flex-row items-start md:items-center mt-5">
          <div className="flex items-center mb-4 md:mb-0">
            <button
              onClick={handleDecrease}
              className="bg-black text-white border-2 border-white px-4 py-2 rounded-l-full cursor-pointer hover:bg-stone-500 hover:text-black"
            >
              -
            </button>
            <span className="px-4 py-2 bg-black text-white">{quantity}</span>
            <button
              onClick={handleIncrease}
              className="bg-black text-white border-2 border-white px-4 py-2 rounded-r-full cursor-pointer hover:bg-stone-500 hover:text-black"
            >
              +
            </button>
          </div>
        </div>

        {/* Add to cart button */}
        <div className="mt-5">
          <button
            onClick={() =>
              addToCart({
                id,
                name: product.name,
                image: product.image,
                price: Number(product.price.replace(/[^0-9.-]+/g, "")),
                size: selectedSize,
                quantity,
              })
            }
            className="bg-white text-black py-3 px-6 rounded-full w-full md:w-70 md:ml-18 cursor-pointer hover:bg-stone-600 hover:text-white"
          >
            <span className="flex items-center justify-center gap-3 text-lg">
              <ShoppingCart className="h-5 w-5" />
              Add to cart
            </span>
          </button>
        </div>

        {/* Buy Now button */}
        <div className="mt-3">
          <button
            onClick={handleCheckout}
            className="bg-gray-300 text-black text-lg font-semibold px-6 py-3 rounded-full w-full md:w-110 md:-ml-2 hover:bg-stone-900 hover:text-white cursor-pointer"
          >
            Buy now
          </button>
        </div>

        <h2 className="mt-5 text-xl font-medium"> Description:</h2>
        <ul className="list-disc pl-5 text-white mt-2">
          {product.description.map((item, index) => (
            <li key={index} className="mb-1 uppercase">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
