import RecipeCard from "./RecipeCard";
export default function RecipeList({ recipes, viewRecipe }) {
    return (
        <div className="recipe-container">{recipes.map((item) => (
            <RecipeCard key={item.id} recipe={item} viewRecipe={viewRecipe} />))}
        </div>
    );
}
