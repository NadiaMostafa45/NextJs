import { useState } from "react";
import { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  brand: string;
  thumbnail: string;
  rating: number;
};

type ProductsProps = {
  products: Product[];
};

export default function ProductsPage({ products }: ProductsProps) {
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [sortBy, setSortBy] = useState("");

  // Extract unique brands dynamically
  const brands = [
    "all",
    ...Array.from(new Set(products.map((p) => p.brand).filter(Boolean))),
  ];

  // Filter products by brand
  const filteredProducts =
    selectedBrand === "all"
      ? products
      : products.filter((product) => product.brand === selectedBrand);

  // Sort products
  const sortedProducts = [...filteredProducts];
  if (sortBy === "price") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "rating") {
    sortedProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <>
      <Head>
        <title>Featured Products - NextShop</title>
        <meta
          name="description"
          content="Explore our handpicked collection of high-quality items fetched directly via SSG with filtering and sorting options."
        />
      </Head>

      <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
              Featured Products
            </h1>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-lg max-w-xl mx-auto">
              Explore our handpicked collection of high-quality items fetched directly via Next.js SSG.
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                Explore Catalog
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Showing {sortedProducts.length} premium items
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {/* Brand Filter */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                  Brand Filter
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer min-w-[150px] shadow-sm"
                >
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand === "all" ? "All Brands" : brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort By Selector */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                  Sort Options
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer min-w-[150px] shadow-sm"
                >
                  <option value="">Default (Featured)</option>
                  <option value="price">Price: Low to High</option>
                  <option value="rating">Rating: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grid Layout */}
          {sortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-3xl">
              <p className="text-zinc-500 dark:text-zinc-400 text-lg">
                No products found matching the criteria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  className="group flex flex-col bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-all duration-300"
                >
                  <div className="relative aspect-square w-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden flex items-center justify-center">
                    {product.thumbnail ? (
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-400">
                        No Image
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-2 py-1 rounded-lg text-[11px] font-bold text-amber-500 flex items-center gap-1 shadow-sm border border-zinc-200/30 dark:border-zinc-700/30">
                      <span>★</span>
                      <span>{product.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                        {product.brand || "Generic"}
                      </span>
                      <h3 className="mt-1 font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                        {product.title}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-black text-zinc-900 dark:text-white">
                        ${product.price.toFixed(2)}
                      </span>
                      <Link
                        href={`/products/${product.id}`}
                        className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<ProductsProps> = async () => {
  let products: Product[] = [];
  try {
    const res = await fetch("https://dummyjson.com/products");
    if (res.ok) {
      const data = await res.json();
      products = data.products || [];
    }
  } catch (error) {
    console.error("Error pre-fetching products listing:", error);
  }

  return {
    props: {
      products,
    },
    // Revalidate once an hour
    revalidate: 3600,
  };
};
