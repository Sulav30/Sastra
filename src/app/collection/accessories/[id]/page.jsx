"use client";
import { ShoppingCart } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation"; // Import useRouter for navigation

const productDetails = {
  "sastra-durag": {
    name: "Sastra Durag",
    price: "रु 700",
    image: "/accessories/acces1.png",
    description: ["Cotton", "Made in Nepal", "Free size"],
  },
  "sastra-ski-mask": {
    name: "Sastra Ski Mask",
    price: "रु 600",
    image: "/accessories/acces2.png",
    description: ["Hand woven", "Acrylic wool", "Made in Nepal", "Free size"],
  },
  "sastra-balaclava": {
    name: "Sastra Balaclava",
    price: "रु 900",
    image: "/accessories/acces3.png",
    description: [
      "Made in Nepal",
      "Free size",
      "Weight: 0.06kg",
      "Dimensions: 4.53 x 1.85 x 1.97 in",
    ],
  },
};

export default function ProductDetails() {
  const params = useParams();
  const id = params.id;

  const { addToCart } = useCart();

  const router = useRouter(); // Initialize router

  const product = productDetails[id];
  if (!product) {
    return <p>Product not found</p>;
  }

  const [quantity, setQuantity] = useState(1);

  const handleIncrease = () => setQuantity(quantity + 1);
  const handleDecrease = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  // Handle checkout button click to navigate to checkout
  const handleCheckout = () => {
    addToCart({
      id,
      name: product.name,
      image: product.image,
      price: Number(product.price.replace(/[^0-9.-]+/g, "")), // Remove ₹ and convert to number
      quantity,
    });
    router.push("/checkout"); // Navigate to checkout page
  };

  return (
    <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-10 p-4 md:p-10 font-serif">
      <div className="flex justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full max-w-sm md:w-100 md:h-100 h-auto object-cover rounded-lg"
        />
      </div>

      <div className="p-4 md:p-10 bg-black text-white shadow-lg rounded-lg">
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
        <p className="text-2xl font-semibold text-green-500 mb-5">
          {product.price}
        </p>

        {/* Quantity Selector */}
        <div className="flex items-center mt-4">
          <button
            onClick={handleDecrease}
            className="bg-black text-white border-2 border-white px-4 py-2 rounded-l-full cursor-pointer hover:bg-stone-500 hover:text-black"
          >
            -
          </button>
          <span className="px-4 py-2 ">{quantity}</span>
          <button
            onClick={handleIncrease}
            className="bg-black text-white border-2 border-white px-4 py-2 rounded-r-full cursor-pointer hover:bg-stone-500 hover:text-black"
          >
            +
          </button>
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
            className="bg-stone-300 text-black text-lg font-semibold px-6 py-3  md:w-110 md:-ml-2  rounded-full w-full hover:bg-stone-900 hover:text-white cursor-pointer"
          >
            Buy now
          </button>
        </div>

        <h2 className="mt-6 text-xl font-medium">Description:</h2>
        <ul className="list-disc pl-5 text-white mt-2">
          {product.description.map((item, index) => (
            <li key={index} className="mb-2 uppercase">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
