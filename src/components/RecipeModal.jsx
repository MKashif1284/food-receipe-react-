export default function RecipeModal({ recipe, show, close }) {
    if (!show || !recipe)
        return null;
    return (
        <div className="modal">
            <div className="modal-content">
                <span className="close" onClick={close}>
                    ×
                </span>
                <img src={recipe.image_url} className="modal-image" />
                <h2>{recipe.title}</h2>
                <p>Publisher:{" "}{recipe.publisher}</p>
                <p> Cooking:{" "}{recipe.cooking_time} mins</p>
                <p>Servings:{" "}{recipe.servings}</p>
                <h3>Ingredients</h3>
                <ul>{recipe.ingredients.map((item, i) => (
                    <li key={i}>{item.quantity}{" "}{item.unit}{" "}{item.description}</li>))}
                </ul>
                <a href={recipe.source_url} target="_blank">Full Recipe</a>
            </div>
        </div>
    );
}