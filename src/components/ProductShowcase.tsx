import React from "react";
import { Package, Box, ShoppingBag, Truck } from "lucide-react";
import type { Product } from "../types";

const products: Product[] = [
  {
    id: 1,
    title: "Industrial Pallet Crates",
    category: "Logistics",
    description:
      "Heavy-duty HDPE crates designed for automated warehousing and heavy loads.",
    image:
      "https://images.unsplash.com/photo-1595079676614-8f74b8782a17?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Food Grade Buckets",
    category: "Packaging",
    description:
      "Airtight, BPA-free containers ideal for dairy, sauces, and dry ingredients.",
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Household Organizers",
    category: "Home",
    description:
      "Sleek, stackable storage solutions for modern homes. Durable and colorful.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Agricultural Baskets",
    category: "Agriculture",
    description:
      "Ventilated designs perfect for harvesting and transporting produce.",
    image:
      "https://images.unsplash.com/photo-1615818499660-302488a44da7?auto=format&fit=crop&q=80&w=800",
  },
];

const ProductShowcase: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-blue mb-4">
            Our Product Lines
          </h2>
          <div className="w-20 h-1 bg-brand-orange mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Engineered for strength and versatility. Browse our categories to
            find the perfect solution for your industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-brand-orange text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {product.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-brand-blue mb-2 group-hover:text-brand-orange transition-colors">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {product.description}
                </p>
                <button className="text-brand-orange font-semibold text-sm flex items-center gap-1 group/btn">
                  View Details
                  <span className="transform transition-transform group-hover/btn:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-12">
          <div className="text-center p-4">
            <Package className="w-10 h-10 text-brand-orange mx-auto mb-3" />
            <h4 className="font-bold text-brand-blue">Custom Molds</h4>
            <p className="text-sm text-gray-500">Tailored to your needs</p>
          </div>
          <div className="text-center p-4">
            <Box className="w-10 h-10 text-brand-orange mx-auto mb-3" />
            <h4 className="font-bold text-brand-blue">Bulk Orders</h4>
            <p className="text-sm text-gray-500">High volume capacity</p>
          </div>
          <div className="text-center p-4">
            <Truck className="w-10 h-10 text-brand-orange mx-auto mb-3" />
            <h4 className="font-bold text-brand-blue">Global Shipping</h4>
            <p className="text-sm text-gray-500">Export quality logistics</p>
          </div>
          <div className="text-center p-4">
            <ShoppingBag className="w-10 h-10 text-brand-orange mx-auto mb-3" />
            <h4 className="font-bold text-brand-blue">Retail Ready</h4>
            <p className="text-sm text-gray-500">Premium finishing</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
