import React, { useContext, useEffect, useState } from "react";
import { RecipeContext } from "../context";

const SearchBar = () => {

  const { data, setData, search, setSearch, loading, setLoading, error, setError } = useContext(RecipeContext);
  
  const fetchRecipes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const result = await res.json();
      if (result.meals) {
        setData(result.meals);
      } else {
        setData([]);
      }
    } catch (err) {
      setError("Failed to fetch recipes. Please try again later.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRecipes();
  }, [search]);

  return (
    <div className="max-w-6xl mx-auto py-10">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a dish (e.g. pizza, pasta, chicken)"
          className="w-full sm:w-96 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          onClick={fetchRecipes}
          className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition"
        >
          🔍 Search
        </button>
      </div>

      {/* Loading / Error States */}
      {loading && <p className="text-center text-gray-600">Loading recipes...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && !error && data.length === 0 && (
        <p className="text-center text-gray-500">No recipes found 😔</p>
      )}

    </div>
  );
};

export default SearchBar;
