let meals = [
  {
    id: "honey-garlic-salmon",
    name: "Honey Garlic Salmon",
    category: "Seafood",
    difficulty: "Easy",
    rating: 4.8,
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    servings: 2,
    review : '(200 reviews)',
    description:
      "Pan-seared salmon in a rich honey garlic sauce",
     imageUrl:  'images.jpeg' ,
      ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4–5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4–5 minutes."
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg"
    },
    chefsTips: [
      "Don't overcook salmon - it should be slightly pink in the center.",
      "Use wild-caught salmon for best flavor and nutrition.",
      "Let the sauce caramelize slightly for deeper flavor.",
      "Pair with steamed broccoli or asparagus for a complete meal."
    ]
  },
  {
    id: "beef-tacos",
    name: "Beef Tacos",
    category: "American",
    difficulty: "Easy",
    rating: 4.6,
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
    servings: 3,
     review : '(120 reviews)',
    description:
      "Crispy taco shells filled with seasoned ground beef",
        imageUrl :'istockphoto-1146906219-2048x2048.jpg'  ,
      ingredients: [
      "500g ground beef",
      "1 small onion, diced",
      "2 tablespoons taco seasoning",
      "8 taco shells",
      "1 cup shredded cheddar cheese",
      "1 cup shredded lettuce",
      "Diced tomatoes for topping",
      "Sour cream for serving"
    ],
    instructions: [
      "Cook ground beef until browned, then add onion and sauté.",
      "Stir in taco seasoning and a splash of water. Simmer 5 minutes.",
      "Warm taco shells in the oven.",
      "Fill shells with beef, lettuce, cheese, and tomatoes.",
      "Top with sour cream and serve immediately."
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "30g",
      carbohydrates: "40g",
      fat: "28g",
      fiber: "4g",
      sodium: "780mg"
    },
    chefsTips: [
      "Lightly toast taco shells for extra crunch.",
      "Add jalapeños for a spicy kick.",
      "Use fresh lime juice on top for extra brightness."
    ]
  },

  {
    id: "chicken-alfredo",
    name: "Creamy Chicken Alfredo",
    category: "Italian",
    difficulty: "Intermediate",
    rating: 4.9,
    prepTimeMinutes: 25,
    cookTimeMinutes: 25,
    servings: 2,
   review : '(204 reviews)',
    description:
      "Rich and creamy Alfredo pasta tossed",
          imageUrl : 'istockphoto-506916161-2048x2048.jpg' ,
      ingredients: [
      "200g fettuccine pasta",
      "2 chicken breasts, sliced",
      "2 tablespoons butter",
      "1 cup heavy cream",
      "1 cup grated parmesan",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Fresh parsley for garnish"
    ],
    instructions: [
      "Cook pasta according to package instructions.",
      "Sauté chicken slices with salt and pepper until golden.",
      "Add butter and garlic, cook 1 minute.",
      "Pour in heavy cream and simmer for 5 minutes.",
      "Add parmesan until creamy, then toss pasta with the sauce.",
      "Garnish with parsley and serve hot."
    ],
    nutrition: {
      calories: "760 kcal",
      protein: "45g",
      carbohydrates: "60g",
      fat: "38g",
      fiber: "3g",
      sodium: "850mg"
    },
    chefsTips: [
      "Use fresh parmesan for the creamiest texture.",
      "Don’t overcook the chicken to keep it tender.",
      "Add broccoli for a healthier variation."
    ]
  },

  /* ------------------------------------------------------ */
  {
    id: "lasagna-bolognese",
    name: "Lasagna Bolognese",
    category: "Italian",
    difficulty: "Intermediate",
    rating: 4.7,
    prepTimeMinutes: 30,
    cookTimeMinutes: 90,
    servings: 2,
   review : '(230 reviews)',
    description:
      "Layered Italian pasta with rich meat sauce",
          imageUrl :'istockphoto-505754880-612x612.jpg' ,
      ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "1 onion, diced",
      "2 carrots, diced",
      "400g tomato sauce",
      "2 cups béchamel",
      "200g mozzarella",
      "100g parmesan",
      "Fresh basil"
    ],
    instructions: [
      "Cook beef with onion and carrots until browned.",
      "Add tomato sauce and simmer for 30 minutes.",
      "Preheat oven to 180°C.",
      "Layer meat sauce, lasagna sheets, and béchamel. Repeat.",
      "Top with mozzarella and parmesan.",
      "Bake for 45 minutes and rest 10 minutes before serving."
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg"
    },
    chefsTips: [
      "Make the sauce a day earlier for deeper flavor.",
      "Let the lasagna rest before slicing.",
      "Use fresh basil for aroma."
    ]
  },

  /* ------------------------------------------------------ */
  {
    id: "shrimp-scampi",
    name: "Shrimp Scampi",
    category: "Seafood",
    difficulty: "Easy",
    rating: 4.8,
    prepTimeMinutes: 10,
    cookTimeMinutes: 8,
    servings: 2,
     review : '(470 reviews)',
    description:
      "Garlic butter shrimp tossed with lemon ",
        imageUrl : 'istockphoto-1486909775-612x612.jpg',
      ingredients: [
      "300g large shrimp, peeled",
      "3 tablespoons butter",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1/2 cup white wine or broth",
      "Juice of 1 lemon",
      "Parsley for garnish",
      "Cooked pasta (optional)"
    ],
    instructions: [
      "Heat olive oil and butter in a skillet.",
      "Add garlic and cook 1 minute.",
      "Add shrimp and sauté until pink.",
      "Pour wine or broth and lemon juice. Simmer 2 minutes.",
      "Serve over pasta and garnish with parsley."
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "32g",
      carbohydrates: "12g",
      fat: "28g",
      fiber: "1g",
      sodium: "680mg"
    },
    chefsTips: [
      "Use fresh lemon for the brightest flavor.",
      "Don’t overcook the shrimp—they cook fast!",
      "Add chili flakes for extra heat."
    ]
  },
  {
  id: "classic-beef-burger",
  name: "Classic Beef Burger",
  category: "Burger",
  difficulty: "Easy",
  rating: 4.7,
  prepTimeMinutes: 10,
  cookTimeMinutes: 8,
  servings: 1,
  review: "(150 reviews)",
  description: "Juicy grilled beef burger with melted cheese",
  imageUrl: "istockphoto-1473452859-612x612.jpg",
  ingredients: [
    "150g ground beef patty",
    "Salt and black pepper",
    "1 slice cheddar cheese",
    "Burger bun",
    "Lettuce",
    "Tomato slices",
    "Onion slices",
    "Ketchup & mayo"
  ],
  instructions: [
    "Season beef patty with salt and pepper.",
    "Heat a grill or skillet over medium-high heat.",
    "Cook the patty for 3–4 minutes per side.",
    "Add cheddar on top and let it melt.",
    "Assemble burger with lettuce, tomato, onion, and sauces."
  ],
  nutrition: {
    calories: "520 kcal",
    protein: "32g",
    carbohydrates: "28g",
    fat: "32g",
    fiber: "2g",
    sodium: "680mg"
  },
  chefsTips: [
    "Don’t press the patty while cooking to keep it juicy.",
    "Lightly toast the bun for extra flavor.",
    "Use fresh beef with 20% fat for best results."
  ]
},
{
  id: "margherita-pizza",
  name: "Margherita Pizza",
  category: "Pizza",
  difficulty: "Medium",
  rating: 4.9,
  prepTimeMinutes: 30,       
  cookTimeMinutes: 20,        
  servings: 1,
  review: "(300 reviews)",
  description: "Classic Italian pizza with tomato sauce, mozzarella, and basil",
  imageUrl: "istockphoto-1393150881-612x612.jpg",
  ingredients: [
    "1 pizza dough ball",
    "1/2 cup tomato sauce",
    "1 cup fresh mozzarella",
    "Fresh basil leaves",
    "1 tablespoon olive oil",
    "Salt & pepper"
  ],
  instructions: [
    "Preheat oven to 250°C.",
    "Spread tomato sauce over the dough.",
    "Add mozzarella evenly on top.",
    "Bake for 15–18 minutes until crust is golden.",
    "Add basil and drizzle olive oil before serving."
  ],
  nutrition: {
    calories: "750 kcal",
    protein: "28g",
    carbohydrates: "92g",
    fat: "28g",
    fiber: "4g",
    sodium: "900mg"
  },
  chefsTips: [
    "Use a pizza stone for a crispier crust.",
    "Don’t overload the pizza with cheese.",
    "Brush the edges with olive oil for better browning."
  ]
}


];
var qw = document.getElementById("id11");
function put(r) {
  let fat = "";

  for (let i = 0; i < meals[r].ingredients.length; i++) {
    fat += `
      <div class="num-t d-flex flex-wrap mb-3 ">
        <div class="numm">
          ${i + 1}
        </div>
        <div class="t-num">
          <span>${meals[r].ingredients[i]}</span>
        </div>
      </div>
    `;
  }

  document.getElementById("pills-home").innerHTML = fat;
}
function putt(r) {
  let fatt = "";

  for (let i = 0; i < meals[r].instructions.length; i++) {
    fatt += `
      <div class="num-t sas d-flex flex-wrap  gap-3">
      <div class="numm dy">
        ${i + 1}
      </div>
      <div class="num-t xy d-flex flex-wrap justify-content-center align-items-center">
${meals[r].instructions[i]}
      </div>
     </div> 
     `
  }

  document.getElementById("pills-profile").innerHTML = fatt;
}
function puttt(r) {
  let fattt = "";

  for (let i = 0; i < meals[r].chefsTips.length; i++) {
    fattt += `    <div class="fin d-flex flex-wrap gap-2">
        <div class="fin1">
         <i class="fa-solid fa-circle-check" style="color:#E17100;"></i>
        </div>
        <div class="fin2">
${meals[r].chefsTips[i]}
        </div>
      </div>
      
  </div>
  `
  }

  document.getElementById("pills-contac").innerHTML = fattt;
}

function change() {
  let r = Math.floor(Math.random() * meals.length);
 qw.innerHTML = ` <div class="row">
          <div class="bg-white mb-4 mb-2  allall overflow-hidden d-flex flex-wrap ">
            <div class="col-12 col-lg-5 all    d-flex flex-wrap flex-column justify-content-between"  style="
  background-image: url(./image/${meals[r].imageUrl});
  background-size: cover;
  background-position: center;;
" >
                <div class="all1 m-4 bg-light d-inline">
                   <i class="fa-solid fa-star" style="color: #fdc700;"></i>
                   <span class="fw-bolder">${meals[r].rating}</span>
                   <span class="spectial-font">${meals[r].review}</span>
                </div>
                <div class="all2 d-flex flex-wrap gap-5 justify-content-center align-items-center">
                  <div class="all21 d-flex flex-wrap  justify-content-center align-items-center flex-column">
                    <i class="fa-solid fa-clock fs-5" style="color: #FF6900;"></i>
                    <span class="spectial-font">Prep Time</span>
                    <span class="fw-bolder">${meals[r].prepTimeMinutes} min</span>
                  </div>
                  <div class="all21 d-flex flex-wrap  justify-content-center align-items-center flex-column">
                   <i class="fa-solid fa-fire-burner fs-4 text-danger"></i>
                    <span class="spectial-font">Cook Time</span>
                    <span class="fw-bolder">${meals[r].cookTimeMinutes} min</span>
                  </div>
                  <div class="all21 d-flex flex-wrap  justify-content-center align-items-center flex-column">
                    <i class="fa-solid fa-users fs-5 text-primary"></i>
                    <span class="spectial-font">Servings</span>
                    <span class="fw-bolder">${meals[r].servings} people</span>
                  </div>
                </div>
            </div>
              <div class=" col-12 col-lg-7 all11">
                    <div class="all111 mb-2">
                      <span class="text-success bgg px-3 py-1 rounded-4 " >${meals[r].difficulty}</span>
                      <span class="bg-primary-subtle py-1 px-3 rounded-4 tex">${meals[r].category} </span>
                    </div>
                    <div class="title d-flex flex-wrap justify-content-between">
                      <div class="one-tit">
                        <h1 class="fw-bold">${meals[r].name}</h1>
                        <p class="fs-5">${meals[r].description}</p>
                      </div>
                      <div class="two-tit d-flex flex-wrap gap-2">
                         <i class="fa-solid fa-bookmark size-icons"></i> 
                         <i class="fa-solid fa-share-nodes"></i>
                      </div>
                    </div> 
                    
                ${meals[r].prepTimeMinutes + meals[r].cookTimeMinutes > 45 ? `
  <div class="error bg-danger-subtle d-flex flex-wrap justify-content-start align-items-center rounded-3 gap-2">
    <div class="error1">
      <i class="fa-solid fa-triangle-exclamation fs-4" style="color: #fb2c36;"></i>
    </div>
    <div class="error2">
      <h3>Extended Preparation Time</h3>
      <p>This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
    </div>
  </div>
` : "" }

                        <div class="tabs">
                      <ul class="nav nav-pills mb-3 d-flex flex-wrap justify-content-center p-3 border-bottom gap-lg-3" id="pills-tab" role="tablist">
  <li class="nav-item" role="presentation">
    <button class="nav-link active" id="pills-home-tab" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-controls="pills-home" aria-selected="true">
  <i class="fa-solid fa-list-check"></i>
         <span> ingredients</span>
    </button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link" id="pills-profile-tab" data-bs-toggle="pill" data-bs-target="#pills-profile" type="button" role="tab" aria-controls="pills-profile" aria-selected="false">
       <i class="fa-solid fa-book-open"></i>
      <span>Instructions</span>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link" id="pills-contact-tab" data-bs-toggle="pill" data-bs-target="#pills-contact" type="button" role="tab" aria-controls="pills-contact" aria-selected="false">
       <i class="fa-solid fa-chart-pie"></i>
         <span>Nutrition</span>
    </button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link" id="pills-contac-tab" data-bs-toggle="pill" data-bs-target="#pills-contac" type="button" role="tab" aria-controls="pills-contac" aria-selected="false">
         <i class="fa-solid fa-lightbulb"></i>
      <span>Chef's Tips</span>
    </button>
  </li>
</ul>
<div class="tab-content" id="pills-tabContent">
  <div class="tab-pane fade show active p-4 overflow-y-scroll sa " id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab" tabindex="0">
                    
                    
  </div>
  <div class="tab-pane fade  overflow-y-scroll sa  bg-white" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab" tabindex="0">
  
      
  </div>
  <div class="tab-pane fade " id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab" tabindex="0">
     <div class="row g-3 ss">
        <div class="col-12 col-md-6   ">
          <div class="impp d-flex flex-wrap justify-content-between align-items-center">
           <div class="dr1 d-flex flex-wrap  justify-content-center align-items-center gap-3">
            <i class="fa-solid fa-fire"></i>
        <span>    Calories</span>
           </div> 
           <div class="dr2">
          ${meals[r].nutrition.calories}
           </div>
        </div> </div>
        <div class="col-12 col-md-6   ">
          <div class="impp d-flex flex-wrap justify-content-between align-items-center">
           <div class="dr1 d-flex flex-wrap  justify-content-center align-items-center gap-3">
        <i class="fa-solid fa-dumbbell" style="color: #155DFC ; background-color: #DBEAFE;"></i>
        <span>Protein</span>
           </div> 
           <div class="dr2">
   ${meals[r].nutrition.protein}
           </div>
        </div> </div>
         <div class="col-12 col-md-6   ">
          <div class="impp d-flex flex-wrap justify-content-between align-items-center">
           <div class="dr1 d-flex flex-wrap  justify-content-center align-items-center gap-3">
          <i class="fa-solid fa-wheat-awn" style="color: #D08700; background-color: #FEF9C2;"></i>
        <span>  Carbohydrates</span>
           </div> 
           <div class="dr2">
           ${meals[r].nutrition.carbohydrates}
           </div>
        </div> </div>
          <div class="col-12 col-md-6   ">
          <div class="impp d-flex flex-wrap justify-content-between align-items-center">
           <div class="dr1 d-flex flex-wrap  justify-content-center align-items-center gap-3">
           <i class="fa-solid fa-droplet" style="color:#E7000B ; background-color:#FFE2E2 ;"></i>
        <span>   Fat</span>
           </div> 
           <div class="dr2">
            ${meals[r].nutrition.fat}
           </div>
        </div> </div>
          <div class="col-12 col-md-6   ">
          <div class="impp d-flex flex-wrap justify-content-between align-items-center">
           <div class="dr1 d-flex flex-wrap  justify-content-center align-items-center gap-3">
            <i class="fa-solid fa-seedling" style="color:#00A63E; background-color:#DBFCE7 ;"></i>
        <span>   Fiber</span>
           </div> 
           <div class="dr2">
            ${meals[r].nutrition.fiber} 
           </div>
        </div> </div>
          <div class="col-12 col-md-6   ">
          <div class="impp d-flex flex-wrap justify-content-between align-items-center">
           <div class="dr1 d-flex flex-wrap  justify-content-center align-items-center gap-3">
        <i class="fa-solid fa-cube" style="color:#E60076 ; background-color: #FCE7F3;"></i>
        <span>   Sodium</span>
           </div> 
           <div class="dr2">
                   ${meals[r].nutrition.sodium}
           </div>
        </div> </div>
  </div> 
  </div>
  <div class="tab-pane fade " id="pills-contac" role="tabpanel" aria-labelledby="pills-contac-tab" tabindex="0">
  
</div> </div>
                  <div class="dd">
                         <button class="button-imp shadow"  onclick="change()">
                   <i class="fa-solid fa-rotate pe-2"></i>
            <span>Try Another Recipe</span> 
            </button>
           </div>
               </div>
        </div> 
      </div>`     
        put(r);
         putt(r) ;
         puttt(r);
      
}
