import Link from "next/link";
import { notFound } from "next/navigation";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
};

export async function generateStaticParams() {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();
  
  return data.products.map((product: { id: number }) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let product: Product | null = null;
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    if (res.ok) {
      product = await res.json();
    }
  } catch (error) {
    console.error("Error fetching product details:", error);
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-8 group"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform">
            ←
          </span>
          Back to Products
        </Link>

        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/60 dark:border-zinc-800/60 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 p-6 sm:p-10">
            <div className="flex flex-col justify-center bg-zinc-100 dark:bg-zinc-950 rounded-2xl overflow-hidden aspect-square relative max-h-[450px]">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-full object-contain p-6"
              />
              {product.discountPercentage > 0 && (
                <div className="absolute top-4 left-4 bg-rose-500 text-white font-bold text-xs uppercase px-3 py-1.5 rounded-full shadow-md">
                  Save {product.discountPercentage.toFixed(0)}%
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                  <span>{product.brand || "Generic"}</span>
                  <span>•</span>
                  <span>{product.category}</span>
                </div>

                <h1 className="mt-3 text-3xl font-extrabold text-zinc-900 dark:text-white leading-tight">
                  {product.title}
                </h1>
                <div className="flex items-center gap-2 mt-4">
                  <div className="flex items-center text-amber-500 font-bold text-sm bg-amber-500/10 px-2.5 py-1 rounded-lg">
                    <span className="mr-1">★</span>
                    <span>{product.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    Excellent Customer Reviews
                  </span>
                </div>

                <div className="mt-6 flex items-baseline gap-4">
                  <span className="text-4xl font-black text-zinc-900 dark:text-white">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.discountPercentage > 0 && (
                    <span className="text-lg text-zinc-400 dark:text-zinc-500 line-through">
                      ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="mt-6 border-t border-zinc-200/50 dark:border-zinc-800/50 pt-6">
                  <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                    Product Description
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-zinc-200/50 dark:border-zinc-800/50 pt-6 flex flex-col gap-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-zinc-500 dark:text-zinc-400">
                    Availability:
                  </span>
                  <span
                    className={`font-bold ${
                      product.stock > 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {product.stock > 0 ? `In Stock (${product.stock} left)` : "Out of Stock"}
                  </span>
                </div>
                <button
                  disabled={product.stock === 0}
                  className="w-full py-4 px-6 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-300 dark:disabled:bg-zinc-800 disabled:text-zinc-500 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
                >
                  {product.stock > 0 ? "Add to Shopping Cart" : "Currently Unavailable"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}