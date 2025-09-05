"use client"; // <-- Add this to make it a client component

import dynamic from "next/dynamic";

// Dynamically import the client-only component
const CheckoutSuccess = dynamic(() => import("./CheckoutSuccess"), {
  ssr: false,
  loading: () => <div className="text-white text-center p-6">Loading...</div>,
});

export default function SuccessPage() {
  return <CheckoutSuccess />;
}
