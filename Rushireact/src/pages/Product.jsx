// src/pages/Products.jsx
import React from "react";
import ProductCard from "../components/Productcard";




/**
 * Demo products array:
 * Replace 'image' values with the exact filenames you placed in /public/images/
 * e.g. "/images/Fuaark_Oversized_Tshirts_14.jpg"
 */
const products = [
  // T-shirts
  {
    id: "t1",
    name: "Rushilift Oversized Tee - Black",
    image: "/images/Fuaark_Oversized_Tshirts_14.jpg",
    price: 1499,
    offerPrice: 999,
    sale: true,
    sizes: ["S", "M", "L", "XL"],
    category: "tshirts",
  },
  {
    id: "t2",
    name: "Rushilift Compression Tee - Navy",
    image: "/images/FuaarkCompressionSleevelessNavy_2.jpg",
    price: 1299,
    offerPrice: 899,
    sale: false,
    sizes: ["M", "L", "XL"],
    category: "tshirts",
  },

  // Hoodies (example)
  {
    id: "h1",
    name: "Rushilift Pullover Hoodie - Light Grey",
    image: "/images/Fuaark_Thrive_Pullover_Light_Grey_2.jpg",
    price: 2499,
    offerPrice: 1999,
    sale: true,
    sizes: ["M", "L", "XL"],
    category: "hoodies",
  },

  // Joggers
  {
    id: "j1",
    name: "Rushilift Joggers - Charcoal",
    image: "/images/Fuaark_4_6027ff51-8341-49e2-86a5-83bceb5e55c0.jpg",
    price: 1599,
    offerPrice: 1199,
    sale: false,
    sizes: ["S", "M", "L", "XL"],
    category: "joggers",
  },

  // Vests / Stringers
  {
    id: "s1",
    name: "Rushilift Stringer Vest - White",
    image: "/images/FuaarkBlurredOversizedtshirtsBlack_3.jpg",
    price: 799,
    offerPrice: 599,
    sale: false,
    sizes: ["M", "L", "XL"],
    category: "stringers",
  },

  // Add more products as you like...
];

const groupByCategory = (arr) => {
  return arr.reduce((acc, p) => {
    acc[p.category] = acc[p.category] || [];
    acc[p.category].push(p);
    return acc;
  }, {});
};

const ProductPage = () => {
  const grouped = groupByCategory(products);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8">Shop Collections</h1>

        {Object.keys(grouped).map((cat) => (
          <section key={cat} className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold capitalize">{cat}</h2>
              <a href={`/shop?cat=${cat}`} className="text-sm text-gray-600 hover:underline">
                See all
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {grouped[cat].map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
