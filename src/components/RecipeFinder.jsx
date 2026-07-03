import { useEffect, useState } from "react";

import SearchBar from "./SearchBar";
import RecipeList from "./RecipeList";
import RecipeModal from "./RecipeModal";

export default function RecipeFinder() {
    const [search, setSearch] = useState(""); 
    const [recipes, setRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [showModal, setShowModal] = useState(false);
    useEffect(() => { fetchRecipes("pizza") }, []);
    const fetchRecipes = async (food) => {
        try {
            const res = await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${food}`);
            const data = await res.json();
            setRecipes(data.data.recipes)
        }
        catch (err) { console.log(err) }
    };
    const fetchRecipe = async (id) => {
        try {
            const res = await fetch(`https://forkify-api.jonas.io/api/v2/recipes/${id}`);
            const data = await res.json();
            setSelectedRecipe(data.data.recipe);
            setShowModal(true)
        }
        catch (err) { console.log(err) }
    };
    return (
        <div className="container">
            <h1>
                🍕 Recipe Finder
            </h1>
            <SearchBar search={search} setSearch={setSearch} onSearch={() => fetchRecipes(search)}
            />
            <RecipeList recipes={recipes} viewRecipe={fetchRecipe} />
            <RecipeModal recipe={selectedRecipe} show={showModal} close={() => setShowModal(false)} />
        </div>
    );

}

