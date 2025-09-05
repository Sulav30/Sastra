"use client";
import { ShoppingCart } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation";

const productDetails = {
  "oversized-eagle-tee": {
    name: "Oversized Eagle Tee",
    price: "₹1,700",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt1.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-flower-tee": {
    name: "Oversized Flower Tee",
    price: "₹1,850",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt2.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-basic-tee": {
    name: "Oversized Basic Tee",
    price: "₹1,400",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt3.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },

  "oversized-basic-tee-2": {
    name: "Oversized Basic Tee",
    price: "₹1,400",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt4.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-nature-beauty-tee": {
    name: "Oversized Nature & Beauty Tee",
    price: "₹1,900",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt5.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-vintage-royal-blue-tee": {
    name: "Oversized Vintage Royal Blue Tee",
    price: "₹1,450",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt6.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-floweristic-tee": {
    name: "Oversized Floweristic Tee",
    price: "₹1,650",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt7.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-spreading-love-tee": {
    name: "Oversized Spreading Love Tee",
    price: "₹1,500",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt8.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-mount-clone-tee": {
    name: "Oversized Mount Clone Tee",
    price: "₹1,600",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt9.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-green-cupid-tee": {
    name: "Oversized Green Cupid Tee",
    price: "₹1,550",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt10.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-messi-tee": {
    name: "Oversized Lionel Messi Tee",
    price: "₹2,050",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt11.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-jesus-tee": {
    name: "Oversized Jesus Tee",
    price: "₹2,200",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt12.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-holy-mother-tee": {
    name: "Oversized Holy Mother Tee",
    price: "₹2,200",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt13.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
  "oversized-shree-ganesh-tee": {
    name: "Oversized Shree Ganesh Tee",
    price: "₹2,200",
    description: [
      "Shortsleeve crewneck tee.",
      "Digital graphics.",
      "Ribbed collar.",
      "Made in Nepal.",
      "Cold wash recommended.",
    ],
    image: "/t-shirts/tshirt14.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    chart: [
      { size: "S", chest: "41-42", length: "25-26", sleeve: "7-7.5" },
      { size: "M", chest: "43-44", length: "26-27", sleeve: "8-8.5" },
      { size: "L", chest: "45-46", length: "27-28", sleeve: "8.5-9" },
      { size: "XL", chest: "47-50", length: "28-29", sleeve: "9-9.5" },
      { size: "XXL", chest: "51-52", length: "29-30", sleeve: "10-11" },
    ],
  },
};

export default function ProductDetail() {
  const params = useParams();
  const id = params.id; // This will get the product id from the URL

  const { addToCart } = useCart();

  const router = useRouter(); // Initialize router

  const product = productDetails[id];
  if (!product) {
    return <p>Product not found</p>;
  }

  // State to manage quantity and selected size
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0] || "One Size"
  );

  const handleIncrease = () => setQuantity(quantity + 1);
  const handleDecrease = () => setQuantity(quantity > 1 ? quantity - 1 : 1);
  const handleSizeChange = (size) => setSelectedSize(size);

  // Handle checkout button click to navigate to checkout
  const handleCheckout = () => {
    addToCart({
      id,
      name: product.name,
      image: product.image,
      price: Number(product.price.replace(/[^0-9.-]+/g, "")), // Remove ₹ and convert to number
      size: selectedSize,
      quantity,
    });
    router.push("/checkout"); // Navigate to checkout page
  };

  return (
    // Responsive parent container
    <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-10 p-4 md:p-10 font-serif">
      {/* Product Image section */}
      <div className="flex justify-center ">
        <img
          src={product.image}
          alt={product.name}
          className="w-full md:h-150 md:w-150  object-cover rounded-lg"
        />
      </div>

      {/* Product Details section */}
      <div className="p-4 md:p-0 bg-black text-white shadow-lg rounded-lg md:bg-transparent md:shadow-none md:rounded-none">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 ">{product.name}</h1>
        <p className="text-xl md:text-2xl font-semibold text-green-500 mb-5">
          {product.price}
        </p>

        {/* Size Selection */}
        <div className="mt-5">
          <h2 className="text-medium ">Size</h2>
          <div className="flex flex-wrap gap-2 mt-1 md:space-x-5">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => handleSizeChange(size)}
                className={`px-6 py-2 rounded-full text-sm ${
                  selectedSize === size
                    ? "bg-stone-500 text-black"
                    : "bg-black text-white border-2 border-white  "
                } transition duration-200 cursor-pointer`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity and Cart/Buy Buttons */}
        <div className="mt-5">
          <div className="flex flex-col gap-4">
            <div className="flex items-center">
              <button
                onClick={handleDecrease}
                className="bg-black text-white px-4 py-2 border-white border-2 rounded-l-full cursor-pointer hover:bg-stone-500 hover:text-black"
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
              className="bg-white text-black py-3 px-6  rounded-full w-full md:w-70 md:ml-18 cursor-pointer hover:bg-stone-600 hover:text-white mt-4"
            >
              <span className="flex items-center justify-center gap-3 text-lg">
                <ShoppingCart className="h-5 w-5" />
                Add to cart
              </span>
            </button>
            <button
              onClick={handleCheckout}
              className="bg-gray-300 text-black text-lg font-semibold px-6 py-3 md:w-110 md:-ml-2 rounded-full w-full hover:bg-stone-900 hover:text-white cursor-pointer"
            >
              Buy now
            </button>
          </div>
        </div>

        {/* Description and Size Chart */}
        <h2 className="mt-5 text-xl font-medium ">Description:</h2>
        <p className="underline mt-1 text-red-500">
          DISCLAMIER : GARMENT SIZE REDUCE AFTER FIRST WASH
        </p>
        <ul className="list-disc pl-5  mt-4">
          {product.description.map((item, index) => (
            <li key={index} className="mb-1 uppercase">
              {item}
            </li>
          ))}
        </ul>

        <h2 className="mt-5 text-xl font-medium ">Size Chart:</h2>
        <div className="overflow-x-auto">
          <table className="mt-1 table-auto w-full border-collapse">
            <thead>
              <tr className="bg-white text-black">
                <th className="border px-4 py-2">Size</th>
                <th className="border px-4 py-2">Chest (Inches)</th>
                <th className="border px-4 py-2">Length (Inches)</th>
                <th className="border px-4 py-2">Sleeve (Inches)</th>
              </tr>
            </thead>
            <tbody>
              {product.chart.map((size, index) => (
                <tr key={index}>
                  <td className="border px-4 py-1">{size.size}</td>
                  <td className="border px-4 py-1">{size.chest}</td>
                  <td className="border px-4 py-1">{size.length}</td>
                  <td className="border px-4 py-1">{size.sleeve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
