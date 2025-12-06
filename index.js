const meals = [
  {
    name: "Margherita Pizza",
    level: "Intermediate",
    cuisine: "Italian",
    img: "./img/photo-1574071318508-1cdbab80d002.jpg",
    rating: { stars: 4.3, reviews: 512 },
    details: { prepTime: "90 min", cookTime: "12 min", servings: "2 people" },
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping"
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper.",
      "Roll out dough on a floured surface.",
      "Spread tomato sauce, add mozzarella, drizzle olive oil.",
      "Bake until crust is golden and cheese is melted."
    ],
    nutrition: { calories: "580 kcal", protein: "32 g", carbs: "90 g", fat: "28 g", fiber: "4 g", sodium: "720 mg" },
    tips: [
      "Use a pizza stone for crispier crust.",
      "Don't overload with toppings.",
      "Add basil after baking to keep it fresh.",
      "Let dough rest properly for best texture."
    ]
  },
  {
    name: "Caesar Salad",
    level: "Easy",
    cuisine: "Mediterranean",
    img: "./img/photo-1546069901-eacef0df6022.jpg",
    rating: { stars: 4.5, reviews: 520 },
    details: { prepTime: "15 min", cookTime: "0 min", servings: "2 people" },
    ingredients: [
      "1 head romaine lettuce, cold and crisp",
      "50g parmesan cheese, grated",
      "100g croutons, homemade or store-bought",
      "Caesar dressing (store-bought or homemade)",
      "Optional: grilled chicken breast slices",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly.",
      "Cut lettuce into bite-sized pieces and place in a large bowl.",
      "Add croutons and grated parmesan cheese.",
      "Add grilled chicken if using.",
      "Drizzle with Caesar dressing just before serving.",
      "Toss gently to coat evenly and serve immediately."
    ],
    nutrition: { calories: "320 kcal", protein: "12 g", carbs: "15 g", fat: "24 g", fiber: "4 g", sodium: "460 mg" },
    tips: [
      "Use cold, crisp lettuce for best texture.",
      "Make homemade croutons for better flavor.",
      "Add grilled chicken for a complete meal.",
      "Don't dress salad until ready to serve."
    ]
  },
  {
    name: "Creamy Spaghetti Carbonara",
    level: "Easy",
    cuisine: "Italian",
    img: "./img/photo-1612874742237-6526221588e3.jpg",
    rating: { stars: 4.5, reviews: 400 },
    details: { prepTime: "20 min", cookTime: "20 min", servings: "2 people" },
    ingredients: [
      "200g spaghetti",
      "100g pancetta",
      "2 eggs",
      "50g grated parmesan",
      "2 cloves garlic, minced",
      "Salt and black pepper to taste",
      "Fresh parsley for garnish"
    ],
    instructions: [
      "Cook spaghetti until al dente.",
      "Fry pancetta with garlic until crispy.",
      "Beat eggs with parmesan in a bowl.",
      "Drain pasta and combine quickly with egg mixture and pancetta.",
      "Season with salt and pepper, garnish with parsley.",
      "Serve immediately."
    ],
    nutrition: { calories: "520 kcal", protein: "28 g", carbs: "62 g", fat: "18 g", fiber: "3 g", sodium: "520 mg" },
    tips: [
      "Mix eggs off the heat to prevent scrambling.",
      "Use freshly grated parmesan for best taste.",
      "Serve immediately for creamy texture.",
      "Reserve some pasta water to adjust sauce consistency."
    ]
  },
  {
    name: "Thai Green Curry",
    level: "Intermediate",
    cuisine: "Asian",
    img: "./img/photo-1455619452474-d2be8b1e70cd.jpg",
    rating: { stars: 4.6, reviews: 380 },
    details: { prepTime: "25 min", cookTime: "30 min", servings: "2 people" },
    ingredients: [
      "200g chicken or tofu",
      "1 can coconut milk",
      "2 tablespoons green curry paste",
      "1 bell pepper, sliced",
      "1 zucchini, sliced",
      "1 carrot, sliced",
      "1 tablespoon fish sauce",
      "Fresh basil leaves",
      "Oil for cooking"
    ],
    instructions: [
      "Heat oil in a pan and fry curry paste until fragrant.",
      "Add chicken or tofu and cook until lightly browned.",
      "Pour in coconut milk, bring to simmer.",
      "Add vegetables and cook until tender.",
      "Season with fish sauce and garnish with basil.",
      "Serve hot with steamed rice."
    ],
    nutrition: { calories: "420 kcal", protein: "26 g", carbs: "22 g", fat: "26 g", fiber: "5 g", sodium: "890 mg" },
    tips: [
      "Use fresh basil for authentic flavor.",
      "Adjust curry paste to desired spiciness.",
      "Cook vegetables until just tender for best texture.",
      "Serve immediately for vibrant flavor."
    ]
  },
  {
    name: "BBQ Pulled Pork",
    level: "Easy",
    cuisine: "American",
    img: "./img/photo-1574894709920-11b28e7367e3.jpg",
    rating: { stars: 4.7, reviews: 410 },
    details: { prepTime: "20 min", cookTime: "60 min", servings: "4 people" },
    ingredients: [
      "500g pork shoulder",
      "1 cup barbecue sauce",
      "1 onion, sliced",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Buns or bread for serving"
    ],
    instructions: [
      "Season pork with salt and pepper.",
      "Cook onion and garlic until softened.",
      "Add pork and barbecue sauce, simmer until tender.",
      "Shred pork with forks.",
      "Serve on buns or bread."
    ],
    nutrition: { calories: "620 kcal", protein: "48 g", carbs: "52 g", fat: "22 g", fiber: "3 g", sodium: "780 mg" },
    tips: [
      "Cook low and slow for tender meat.",
      "Use homemade BBQ sauce for richer flavor.",
      "Serve immediately or store leftovers for sandwiches.",
      "Add coleslaw for extra crunch."
    ]
  }
];


window.addEventListener("DOMContentLoaded", () => {
  changeRecipe();
});

function changeRecipe(){
      const randomIndex = Math.floor(Math.random() * meals.length);
  const recipe = meals[randomIndex];
    
    document.getElementById("recipe").innerHTML = `
<div class="container mt-5 pt-4">
  <div class="row bg-white recipe-wrapper">
    <div class="col-lg-4 recipe-image p-0 position-relative">
      <img src="${recipe.img}" alt="">
      <div class="img-rate position-absolute d-flex justify-content-center rounded-pill align-items-center gap-1">
        <i class="fa-solid fa-star text-warning"></i>
        <span class="fw-bolder">${recipe.rating.stars}</span>
        <span class="opacity-50">(${recipe.rating.reviews} reviews)</span>
      </div>
      <div class="row position-absolute d-flex justify-content-between reciep-detailes rounded-4">
        <div class="col-lg-4 text-center">
          <i class="fa-solid fa-clock d-block m-auto"></i>
          <span class="opacity-75 d-block m-auto">PrepTime</span>
          <span class="fw-bolder d-block">${recipe.details.prepTime}</span>
        </div>
        <div class="col-lg-4 text-center">
          <i class="fa-solid fa-fire-burner d-block m-auto text-danger"></i>
          <span class="opacity-75 d-block mb-1">CookTime</span>
          <span class="fw-bolder d-block">${recipe.details.cookTime}</span>
        </div>
        <div class="col-lg-4 text-center">
          <i class="fa-solid fa-users d-block m-auto text-primary"></i>
          <span class="opacity-75 d-block mb-1">Servings</span>
          <span class="fw-bolder d-block">${recipe.details.servings}</span>
        </div>
      </div>
    </div>

    <div class="col-lg-8 recipe-content px-4">
      <div class="content-scroll">
        <div class="header d-flex gap-2 mt-3">
          <span class="text-success">${recipe.level}</span>
          <span class="text-primary">${recipe.cuisine}</span>
        </div>

        <div class="d-flex justify-content-between">
          <div>
            <h2 class="mt-2">${recipe.name}</h2>
            <p class="lead">${recipe.description || ""}</p>
          </div>
          <div class="header-icon d-flex gap-2">
            <i class="fa-solid fa-bookmark fa-xl"></i>
            <i class="fa-solid fa-share-nodes fa-xl"></i>
          </div>
        </div>

        <div class="underline-tabs mb-5">
          <ul class="nav nav-tabs" id="underlineTabs" role="tablist">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#home2" type="button" role="tab">
                <i class="fa-solid fa-list-check"></i> Ingredients
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-bs-toggle="tab" data-bs-target="#profile2" type="button" role="tab">
                <i class="fa-solid fa-book-open"></i> Instructions
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-bs-toggle="tab" data-bs-target="#contact2" type="button" role="tab">
                <i class="fa-solid fa-chart-pie"></i> Nutrition
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-bs-toggle="tab" data-bs-target="#chef-tips" type="button" role="tab">
                <i class="fa-solid fa-lightbulb"></i> Chef's Tips
              </button>
            </li>
          </ul>

          <div class="tab-content">
            <!-- INGREDIENTS -->
            <div class="tab-pane fade show active" id="home2">
              <div class="p-3 mt-4 bg-second rounded-3">
                <ul class="list-unstyled ingredients">
                  ${recipe.ingredients.map((ing, i) => `<li><span>${i+1}</span> ${ing}</li>`).join("")}
                </ul>
              </div>
            </div>

            <!-- INSTRUCTIONS -->
            <div class="tab-pane fade" id="profile2">
              <div class="scroll-section">
                <ul class="list-unstyled instruction mt-4 p-2">
                  ${recipe.instructions.map((step, i) => `<li><span>${i+1}</span> ${step}</li>`).join("")}
                </ul>
              </div>
            </div>

            <!-- NUTRITION -->
            <div class="tab-pane fade" id="contact2">
              <div class="container nutrition">
                <div class="row mb-3 mt-4">
                  <div class="col-md-6">
                    <div class="d-flex justify-content-between bg-light rounded-4 p-3">
                      <span class="d-flex justify-content-center align-items-center gap-2">
                        <i class="fa-solid fa-fire"></i> Calories
                      </span>
                      <span class="fw-bold fs-5">${recipe.nutrition.calories}</span>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="d-flex justify-content-between bg-light rounded-4 p-3">
                      <span class="d-flex justify-content-center align-items-center gap-2"><i class="fa-solid fa-dumbbell"></i> Protein</span>
                      <span class="fw-bold fs-5">${recipe.nutrition.protein}</span>
                    </div>
                  </div>
                </div>
                <div class="row mb-3">
                  <div class="col-md-6">
                    <div class="d-flex justify-content-between bg-light rounded-4 p-3">
                      <span class="d-flex justify-content-center align-items-center gap-2"><i class="fa-solid fa-wheat-awn"></i> Carbohydrates</span>
                      <span class="fw-bold fs-5">${recipe.nutrition.carbs}</span>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="d-flex justify-content-between bg-light rounded-4 p-3">
                      <span class="d-flex justify-content-center align-items-center gap-2"><i class="fa-solid fa-droplet"></i> Fat</span>
                      <span class="fw-bold fs-5">${recipe.nutrition.fat}</span>
                    </div>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-6">
                    <div class="d-flex justify-content-between bg-light rounded-4 p-3">
                      <span class="d-flex justify-content-center align-items-center gap-2"><i class="fa-solid fa-seedling"></i> Fiber</span>
                      <span class="fw-bold fs-5">${recipe.nutrition.fiber}</span>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="d-flex justify-content-between bg-light rounded-4 p-3">
                      <span class="d-flex justify-content-center align-items-center gap-2"> <i class="fa-solid fa-cube"></i> Sodium</span>
                      <span class="fw-bold fs-5">${recipe.nutrition.sodium}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- CHEF TIPS -->
            <div class="tab-pane fade" id="chef-tips">
              <ul class="list-unstyled chef-tips mt-2">
                ${recipe.tips.map(tip => `<li><i class="fa-solid fa-circle-check me-1"></i>${tip}</li>`).join("")}
              </ul>
            </div>

          </div>
        </div>

        <hr class="w-75 opacity-25 m-auto">
        <button type="button" onclick="changeRecipe()" class="mt-3 btn btn-recipe mb-3">
          <i class="fa-solid fa-rotate"></i> Try Another Recipe
        </button>
      </div>
    </div>
  </div>
</div>
`;
}

