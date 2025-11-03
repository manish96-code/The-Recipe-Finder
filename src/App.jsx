import React, { useContext, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { RecipeContext } from "./context";
import RecipeCard from "./components/RecipeCard";
import { Route, Routes } from "react-router";
import RecipeDetail from "./components/RecipeDetail";

const App = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return (
    <RecipeContext.Provider value={{data, setData, search, setSearch, loading, setLoading, error, setError}} >
      <div>
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6 py-10">
                  {!search ? (
                    <h2 className="col-span-full text-2xl font-bold mb-6">
                      Popular Recipes
                    </h2>
                  ) : (
                    <h2 className="col-span-full text-2xl font-bold mb-6">
                      Search Results for "{search}"
                    </h2>
                  )}
                  {data.map((meal) => (
                    <div
                      key={meal.idMeal}
                      className="bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden"
                    >
                      <RecipeCard meal={meal} />
                    </div>
                  ))}
                </div>
              </>
            }
          />

          <Route path="/recipe/:id" element={<RecipeDetail />} />
        </Routes>
      </div>
    </RecipeContext.Provider>
  );
};

export default App;
