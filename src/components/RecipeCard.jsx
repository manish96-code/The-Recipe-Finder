import { Link } from "react-router";

const RecipeCard = ({ meal }) => {
  return (
    <div>
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{meal.strMeal}</h3>
        <p className="text-sm text-gray-500">
          {meal.strArea} • {meal.strCategory}
        </p>
        <Link
          to={`/recipe/${meal.idMeal}`}
          className="inline-block mt-3 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
        >
          View Recipe
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
