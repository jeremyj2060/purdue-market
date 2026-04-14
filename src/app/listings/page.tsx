"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ListingCard from "@/components/ListingCard";
import { listings, categories } from "@/lib/data";
import type { Category, Condition } from "@/lib/types";

const conditions: Condition[] = ["New", "Like New", "Good", "Fair", "Well Loved"];
const sortOptions = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

export default function ListingsPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedCondition, setSelectedCondition] = useState<string>("");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let results = [...listings];

    if (query) {
      const lower = query.toLowerCase();
      results = results.filter(
        (l) =>
          l.title.toLowerCase().includes(lower) ||
          l.description.toLowerCase().includes(lower) ||
          l.category.toLowerCase().includes(lower)
      );
    }

    if (selectedCategory) {
      results = results.filter((l) => l.category === selectedCategory);
    }

    if (selectedCondition) {
      results = results.filter((l) => l.condition === selectedCondition);
    }

    switch (sortBy) {
      case "price-asc":
        results.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        results.sort((a, b) => b.price - a.price);
        break;
      case "newest":
      default:
        results.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }

    return results;
  }, [query, selectedCategory, selectedCondition, sortBy]);

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("");
    setSelectedCondition("");
    setSortBy("newest");
  };

  const hasActiveFilters = query || selectedCategory || selectedCondition;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Browse Listings
          </h1>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search items..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white
                           focus:outline-none focus:ring-2 focus:ring-purdue-gold focus:border-transparent text-sm"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm
                         focus:outline-none focus:ring-2 focus:ring-purdue-gold"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm font-medium"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters - Desktop */}
          <aside
            className={`${
              showFilters ? "block" : "hidden"
            } sm:block w-full sm:w-56 shrink-0`}
          >
            <div className="bg-white rounded-xl border border-gray-100 p-5 sticky top-20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-purdue-old-gold hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Category
                </h4>
                <div className="space-y-1.5">
                  <button
                    onClick={() => setSelectedCategory("")}
                    className={`block w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors ${
                      !selectedCategory
                        ? "bg-purdue-gold/10 text-purdue-black font-medium"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`block w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors ${
                        selectedCategory === cat.name
                          ? "bg-purdue-gold/10 text-purdue-black font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {cat.name}{" "}
                      <span className="text-gray-400">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition Filter */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Condition
                </h4>
                <div className="space-y-1.5">
                  <button
                    onClick={() => setSelectedCondition("")}
                    className={`block w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors ${
                      !selectedCondition
                        ? "bg-purdue-gold/10 text-purdue-black font-medium"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Any Condition
                  </button>
                  {conditions.map((cond) => (
                    <button
                      key={cond}
                      onClick={() => setSelectedCondition(cond)}
                      className={`block w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors ${
                        selectedCondition === cond
                          ? "bg-purdue-gold/10 text-purdue-black font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Listings Grid */}
          <div className="flex-1">
            {/* Active filters badges */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-sm text-gray-500">Filters:</span>
                {query && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purdue-gold/10 text-sm text-purdue-black">
                    &quot;{query}&quot;
                    <button onClick={() => setQuery("")}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purdue-gold/10 text-sm text-purdue-black">
                    {selectedCategory}
                    <button onClick={() => setSelectedCategory("")}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedCondition && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purdue-gold/10 text-sm text-purdue-black">
                    {selectedCondition}
                    <button onClick={() => setSelectedCondition("")}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            <p className="text-sm text-gray-500 mb-4">
              {filtered.length} {filtered.length === 1 ? "result" : "results"}
            </p>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-500 mb-2">No listings found</p>
                <button
                  onClick={clearFilters}
                  className="text-purdue-old-gold hover:underline text-sm"
                >
                  Clear filters and try again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
