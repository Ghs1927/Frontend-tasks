let recipeContainer = document.getElementById("recipeContainer");

async function getRecipes() {
  let food = document.getElementById("searchInput").value;

  if (food.trim() === "") {
    recipeContainer.innerHTML = "<p>Please enter a food name!</p>";
    return;
  }

  recipeContainer.innerHTML = "<p>Loading recipes...</p>";

  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(food)}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch recipes");
    }

    let data = await response.json();

    recipeContainer.innerHTML = "";

    if (data.meals === null) {
      recipeContainer.innerHTML = "<p>No recipes found!</p>";
      return;
    }

    data.meals.forEach((recipe) => {
      recipeContainer.innerHTML += `
                <div class="recipe-card">

                    <img src="${recipe.strMealThumb}"
                    alt="${recipe.strMeal}">

                    <h3>${recipe.strMeal}</h3>

                    <p class="category">
                        Category: ${recipe.strCategory}
                    </p>

                    <p class="category">
                        Area: ${recipe.strArea}
                    </p>

                    <button onclick="showDetails('${recipe.idMeal}')">
                        View Recipe
                    </button>

                </div>
            `;
    });
  } catch (error) {
    recipeContainer.innerHTML =
      "<p>Something went wrong. Please try again!</p>";

    console.log(error);
  }
}

async function showDetails(id) {
  recipeContainer.innerHTML = "<p>Loading recipe details...</p>";

  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch recipe details");
    }

    let data = await response.json();

    if (!data.meals) {
      recipeContainer.innerHTML = "<p>Recipe not found!</p>";
      return;
    }

    let recipe = data.meals[0];

    let ingredients = "";

    for (let i = 1; i <= 20; i++) {
      let ingredient = recipe[`strIngredient${i}`];
      let measure = recipe[`strMeasure${i}`];

      if (ingredient && ingredient.trim() !== "") {
        ingredients += `
                    <li>${measure || ""} ${ingredient}</li>
                `;
      }
    }

    recipeContainer.innerHTML = `

            <div class="recipe-card">

                <img src="${recipe.strMealThumb}"
                alt="${recipe.strMeal}">

                <h3>${recipe.strMeal}</h3>

                <h3>Ingredients</h3>

                <ul>
                    ${ingredients}
                </ul>

                <h3>Instructions</h3>

                <p>
                    ${recipe.strInstructions}
                </p>

                <button onclick="getRecipes()">
                    Back to Recipes
                </button>

            </div>

        `;
  } catch (error) {
    recipeContainer.innerHTML = "<p>Unable to load recipe details.</p>";

    console.log(error);
  }
}
