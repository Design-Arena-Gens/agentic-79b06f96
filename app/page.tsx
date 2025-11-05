"use client";

import { useState } from "react";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import { products, categories } from "./data/products";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const filteredProducts =
    selectedCategory === "Todos"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">
            {selectedCategory === "Todos"
              ? "Catálogo Completo"
              : selectedCategory}
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            {filteredProducts.length} producto{filteredProducts.length !== 1 ? "s" : ""} disponible{filteredProducts.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 text-xl">
              No se encontraron productos en esta categoría.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
