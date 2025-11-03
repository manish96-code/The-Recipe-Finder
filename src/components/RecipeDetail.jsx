import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router";

const RecipeDetail = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeal = async () => {
      setLoading(true);
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await res.json();
      setMeal(data.meals ? data.meals[0] : null);
      setLoading(false);
    };
    fetchMeal();
  }, [id]);

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading recipe...</p>;

  if (!meal)
    return (
      <p className="text-center mt-10 text-red-500">
        Recipe not found 😔
      </p>
    );

  // ingredients + measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Link to="/" className="inline-block mb-6 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
        ← Back
      </Link>

      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {meal.strMeal}
          </h1>
          <p className="text-gray-500 mb-3">
            {meal.strArea} • {meal.strCategory}
          </p>

          <h2 className="text-xl font-semibold mb-2 text-orange-600">
            Ingredients
          </h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-orange-600 mb-3">
          Instructions
        </h2>
        <p className="text-gray-700 leading-relaxed">{meal.strInstructions}</p>
      </div>

      {/* YouTube Video */}
      {meal.strYoutube && (
        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-orange-600 mb-3">
            Watch Tutorial 🎥
          </h2>
          <div className="aspect-w-16 aspect-h-9">
            <iframe
              src={`https://www.youtube.com/embed/${meal.strYoutube.slice(-11)}`}
              title="Recipe Video"
              allowFullScreen
              className="w-full h-80 rounded-xl shadow-md"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeDetail;
