"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Leaf, Wine, Wheat, AlertCircle, StoreIcon, ShoppingBag, Heart, Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import useFavoriteStore from "@/store/useFavoriteStore"; // Import Zustand store
import { toggleFavorite } from "@/controllers/toggleFavorite"; // Import server action
import AddToCartButton from "../AddtoCartButton/AddtoCartButton"; // Import AddToCartButton

export default function CafeMenu({ products, categories, dietaries }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDietary, setSelectedDietary] = useState([]);

  // Zustand store for managing favorites
  const { favorites, toggleFavorite: toggleLocalFavorite } = useFavoriteStore();

  // Filter menu items based on search, category, and dietary preferences
  const filteredItems = products.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category.some((cat) => cat.toLowerCase() === selectedCategory.toLowerCase());
    const matchesDietary =
      selectedDietary.length === 0 || selectedDietary.every((diet) => (item.dietary || []).includes(diet));

    return matchesSearch && matchesCategory && matchesDietary;
  });

  // Toggle dietary filter
  const toggleDietaryFilter = (diet) => {
    setSelectedDietary((prev) =>
      prev.includes(diet) ? prev.filter((d) => d !== diet) : [...prev, diet]
    );
  };

  // Handle favorite toggle
  const handleToggleFavorite = async (productId) => {
    try {
      await toggleFavorite(productId); // Call the server action
      toggleLocalFavorite(productId); // Update Zustand store
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-200 shadow-sm px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/cafestore/cafeonitsha" className="text-2xl font-bold text-amber-800 flex items-center gap-2">
          <StoreIcon className="w-8 h-8" />
          <span>Cafe Onitsha</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center space-x-6">
          <Link
            href="/cafestore/cafeonitsha/place-order"
            className="flex items-center space-x-2 text-amber-800 font-medium hover:text-amber-600 transition-colors duration-200"
          >
            <span>Place Order</span> <ShoppingBag className="w-5 h-5 animate-pulse" />
          </Link>
          {/* Logout Button  */}
          {/* <LogOutBtn /> */}
        </nav>
      </header>

      <div className="w-full py-8 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Welcome to Cafe Onitsha!</h1>
          <p className="text-xl text-amber-700">Discover our exquisite confectionary delights</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg">
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="w-6 h-6 text-amber-500" />
            </div>
            <input
              type="text"
              className="w-full p-4 pl-12 bg-white border-2 border-amber-200 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-300 focus:border-amber-500 transition-all duration-200 text-lg"
              placeholder="Search our delicious menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Dietary Filters */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-amber-800 mb-3">Dietary Preferences</h3>
            <div className="flex flex-wrap gap-3">
              {dietaries.map((diet, index) => (
                <Button
                  key={`diet-${index}`}
                  variant="outline"
                  onClick={() => toggleDietaryFilter(diet)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-full border-2 transition-all duration-200 ${
                    selectedDietary.includes(diet)
                      ? "bg-amber-500 text-white border-amber-500 hover:bg-amber-600"
                      : "bg-white text-amber-700 border-amber-300 hover:bg-amber-50 hover:border-amber-400"
                  }`}
                >
                  {diet === "Vegetarian" && <Leaf className="w-5 h-5" />}
                  {diet === "Vegan" && <Wine className="w-5 h-5" />}
                  {diet === "Gluten-Free" && <Wheat className="w-5 h-5" />}
                  {diet === "Nut-Free" && <AlertCircle className="w-5 h-5" />}
                  <span className="font-medium">{diet}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Category Filters */}
          <div>
            <h3 className="text-lg font-semibold text-amber-800 mb-3">Categories</h3>
            <div className="flex flex-wrap gap-3">
              {["All", ...categories].map((category, index) => (
                <Button
                  key={`category-${index}`}
                  variant="outline"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full border-2 font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-amber-600 text-white border-amber-600 hover:bg-amber-700"
                      : "bg-white text-amber-700 border-amber-300 hover:bg-amber-50 hover:border-amber-400"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id || item._id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-amber-100"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                  <Button
                    size="sm"
                    className="bg-white/90 hover:bg-white text-amber-600 border-0 rounded-full p-2 shadow-md"
                    onClick={() => handleToggleFavorite(item.id || item._id)}
                  >
                    <Heart
                      className={`h-5 w-5 transition-colors duration-200 ${
                        favorites.includes(item.id || item._id)
                          ? "text-red-500 fill-current"
                          : "text-gray-400 hover:text-red-400"
                      }`}
                    />
                  </Button>
                </div>
                <div className="absolute bottom-3 left-3 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ${item.price}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-amber-900 leading-tight">{item.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-amber-600 font-medium">4.5</span>
                  </div>
                </div>
                <p className="text-amber-700 mb-4 line-clamp-2">{item.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {(item.dietary || []).slice(0, 2).map((diet, idx) => (
                      <span
                        key={idx}
                        className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-medium"
                      >
                        {diet}
                      </span>
                    ))}
                  </div>
                  <AddToCartButton product={item} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-amber-800 mb-2">No items found</h3>
            <p className="text-amber-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}