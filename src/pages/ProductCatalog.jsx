import { useState } from 'react';
import productsData from '../products.json';

function ProductCard({ product, onClick }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onClick?.(product);
      }}
      className="group relative cursor-pointer rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight text-gray-900">{product.name}</h3>
        <span className="shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/10">
          {product.category}
        </span>
      </div>
      <p className="mt-2 line-clamp-3 text-sm text-gray-600">{product.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
        <span className="text-sm font-medium text-amber-600">Rating: {product.rating.toFixed(1)}</span>
      </div>
    </div>
  );
}

export default function ProductCatalog() {
  const [products] = useState(productsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProductName, setSelectedProductName] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter((p) => {
        const name = (p.name ?? "").toLowerCase();
        const category = (p.category ?? "").toLowerCase();
        return (
          name.includes(normalizedQuery) || category.includes(normalizedQuery)
        );
      })
    : products;

  const handleProductClick = (product) => {
    setSelectedCategory(product.category ?? "");
    setSelectedProductName(product.name ?? "");
  };

  const recommendedProducts = selectedCategory
    ? products
        .filter(
          (p) =>
            (p.category ?? "") === selectedCategory &&
            (p.name ?? "") !== selectedProductName
        )
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        .slice(0, 3)
    : [];
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Product Catalog</h1>
            <p className="mt-1 text-sm text-gray-500">Browse our curated selection of products</p>
          </div>
          <span className="hidden rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-700 shadow-sm ring-1 ring-gray-200 sm:inline-block">
            {filteredProducts.length} items
          </span>
        </div>
        <div className="mb-6">
          <label htmlFor="search" className="sr-only">Search products</label>
          <div className="relative">
            <svg className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or category..."
              aria-label="Search products by name or category"
              className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-3 text-gray-900 shadow-sm outline-none ring-indigo-500/0 transition-all placeholder:text-gray-400 hover:border-gray-400 focus:border-indigo-500 focus:ring-2"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id ?? p.name} product={p} onClick={handleProductClick} />
          ))}
        </div>
        {recommendedProducts.length > 0 && (
          <div className="mt-10">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Recommended for You</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
              {recommendedProducts.map((p) => (
                <ProductCard
                  key={`rec-${p.id ?? p.name}`}
                  product={p}
                  onClick={handleProductClick}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}


