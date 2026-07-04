const searchBox = document.querySelector(".searchBox");
const searchBtn = document.querySelector(".searchBtn");
const recipeContainer = document.querySelector(".recipe-container");
const recipeDetailsContent = document.querySelector(".recipe-details-content");
const recipecloseBtn = document.querySelector(".recipe-close-btn");

const fetchRecipes = async (query) => {

    recipeContainer.innerHTML = `
    <h2 style="text-align:center">
        🍳 Loading Recipes...
    </h2>`;

    try {

        const data = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );

        const response = await data.json();

        recipeContainer.innerHTML = "";


        if (!response.meals) {
            recipeContainer.innerHTML = `
                <h2 style="text-align:center">
                    😔 No recipes found
                </h2>
            `;
            return;
        }

        response.meals.forEach((meal) => {

            const recipeDiv = document.createElement("div");
            recipeDiv.classList.add("recipe");

            recipeDiv.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3>
                <p><span>${meal.strArea}</span> Dish</p>
                <p>Belongs to <span>${meal.strCategory}</span> Category</p>
            `;

            const button = document.createElement("button");
            button.textContent = "View Recipe";

            button.addEventListener("click", () => {
                openRecipepopup(meal);
            });

            recipeDiv.appendChild(button);
            recipeContainer.appendChild(recipeDiv);
        });

    } catch (error) {

        recipeContainer.innerHTML = `
            <h2 style="text-align:center">
                ❌ Error Fetching Recipes
            </h2>
        `;
    }
};

const fetchIngredients = (meal) => {

    let ingredentsList = "";

    for (let i = 1; i <= 20; i++) {

        const ingredents = meal[`strIngredient${i}`];

        if (ingredents) {

            const measure = meal[`strMeasure${i}`];

            ingredentsList += `
                <li>${measure} ${ingredents}</li>
            `;

        } else {
            break;
        }
    }

    return ingredentsList;
};

const openRecipepopup = (meal) => {

    recipeDetailsContent.innerHTML = `
        <h2 id="recipe">${meal.strMeal}</h2>

        <h3>Ingredients:</h3>

        <ul class="ingredentsList">
            ${fetchIngredients(meal)}
        </ul>

        <div class="recipeInstructions">
            <h3>Instructions:</h3>
            <p>${meal.strInstructions}</p>
        </div>
    `;

    recipeDetailsContent.parentElement.style.display = "block";
};



recipecloseBtn.addEventListener("click", () => {
    recipeDetailsContent.parentElement.style.display = "none";
});



searchBtn.addEventListener("click", (e) => {

    e.preventDefault();

    const searchInput = searchBox.value.trim();

    if (searchInput !== "") {
        fetchRecipes(searchInput);
    }
});

// Default Recipe on Page Load

window.addEventListener("DOMContentLoaded", () => {
    fetchRecipes("cake");
});