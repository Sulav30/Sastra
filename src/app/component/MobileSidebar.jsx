"use client";

import Link from "next/link";
import { X } from "lucide-react";

export default function MobileSidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 backdrop-blur-sm bg-black/30"
          onClick={onClose}
        />
      )}

      {/* Sidebar drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black z-50 transform transition-transform duration-300 ease-in-out  ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header (logo + close icon) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <img src="/sastraicon.PNG" alt="logo" className="h-8" />

          {/* Close icon */}
          <button
            onClick={onClose}
            className="text-white hover:text-red-500 cursor-pointer"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col p-6 space-y-4 text-white text-lg font-semibold ">
          <Link href="/" onClick={onClose} className="hover:text-pink-600">
            Home
          </Link>
          <Link
            href="/collection/tshirts"
            onClick={onClose}
            className="hover:text-pink-600"
          >
            T-Shirts
          </Link>
          <Link
            href="/collection/hoodies"
            onClick={onClose}
            className="hover:text-pink-600"
          >
            Hoodies
          </Link>
          <Link
            href="/collection/accessories"
            onClick={onClose}
            className="hover:text-pink-600"
          >
            Accessories
          </Link>

          <Link href="/about" onClick={onClose} className="hover:text-pink-600">
            About
          </Link>
        </nav>
      </div>
    </>
  );
}
