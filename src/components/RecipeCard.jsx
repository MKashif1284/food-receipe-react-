export default function RecipeCard({ recipe, viewRecipe }) {
    return (
        <div className="card">
            <img src={recipe.image_url} alt={recipe.title} />
            <div className="card-content"> <h2>{recipe.title}</h2>
                <p>{recipe.publisher}</p>
                <button onClick={() => viewRecipe(recipe.id)}>View Recipe</button>
            </div>
        </div>)
}
