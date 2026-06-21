import ProductList from "./ProductList";

export const revalidate = 3600;

export default async function ProductsPage() {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();
  const products = data.products;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white text-center mb-2">
          Featured Products
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-center mb-8 max-w-md mx-auto">
          Explore our handpicked collection of high-quality items fetched directly via SSG.
        </p>
      </div>
      <ProductList products={products} />
    </div>
  );
}
