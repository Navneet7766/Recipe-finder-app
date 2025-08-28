document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const recipeCards = document.querySelectorAll(".recipe-card");
  const heading = document.getElementById("recipe-heading");
  const searchInput = document.getElementById("search-input");

  // Format heading text
  const formatHeading = (category) => {
    if (category === "all") return "All Recipes";
    if (category === "quick-easy") return "Quick & Easy";
    return category.charAt(0).toUpperCase() + category.slice(1) + " Recipes";
  };

  // 🔹 On page load: show only 'popular' category cards
  recipeCards.forEach((card) => {
    const cardCategory = card.getAttribute("data-category");
    card.style.display = cardCategory === "popular" ? "block" : "none";
  });
  heading.textContent = "Popular Recipes";
  document.querySelector(".filter-btn[data-category='all']").classList.remove("active");

  // 🔹 Filter button click
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.getAttribute("data-category");
      const searchQuery = searchInput.value.toLowerCase();

      // Update active class
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      // Update heading
      heading.textContent = formatHeading(category);

      // Show/hide cards based on category and search
      recipeCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        const cardText = card.textContent.toLowerCase();

        const matchesCategory = category === "all" || cardCategory === category;
        const matchesSearch = cardText.includes(searchQuery);

        if (matchesCategory && matchesSearch) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 🔹 Search input (real-time filtering)
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const activeFilter = document.querySelector(".filter-btn.active");
    const category = activeFilter ? activeFilter.getAttribute("data-category") : null;

    recipeCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      const cardText = card.textContent.toLowerCase();

      const matchesCategory = !category || category === "all" || cardCategory === category;
      const matchesSearch = cardText.includes(query);

      if (matchesCategory && matchesSearch) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

    heading.textContent = query ? `Search Results for "${query}"` : formatHeading(category || "popular");
  });
});
// ======= NEW POPUP DETAIL VIEW CODE (Updated for existing HTML) =======

// Example recipe data
const recipeDetails = {
  "Chocolate Lava Cake": {
    title: "Chocolate Lava Cake",
    image: "https://cdn.pixabay.com/photo/2024/04/21/18/43/ai-generated-8711271_1280.jpg",
    ingredients: [
      "1/2 cup butter",
      "170g dark chocolate",
      "1 cup powdered sugar",
      "2 whole eggs",
      "2 egg yolks",
      "6 tbsp flour",
      "Butter for greasing"
    ],
    instructions: [
      "Preheat oven to 220°C. Grease ramekins with butter.",
      "Melt butter and chocolate together until smooth.",
      "Stir in sugar, then whisk in eggs and yolks.",
      "Fold in flour gently.",
      "Pour batter into ramekins, bake 12–14 min until edges are firm but center is soft.",
      "Serve warm with ice cream."
    ]
  },
  "Grilled Garlic Butter Steak": {
  title: "Grilled Garlic Butter Steak",
  image: "https://cdn.pixabay.com/photo/2016/06/15/20/37/grill-1459888_1280.jpg",
  ingredients: [
    "500g large shrimp, peeled and deveined",
    "3 tbsp butter, melted",
    "3 cloves garlic, minced",
    "1 tbsp lemon juice",
    "1 tbsp chopped parsley",
    "Salt and pepper to taste"
  ],
  instructions: [
    "Preheat grill to medium-high heat.",
    "In a bowl, mix melted butter, garlic, lemon juice, salt, and pepper.",
    "Brush shrimp with the butter mixture.",
    "Grill shrimp for 2–3 minutes per side until pink and cooked through.",
    "Sprinkle with parsley and serve hot."
  ]
},
  "Homemade Margherita Pizza": {
    title: "Homemade Margherita Pizza",
    image: "https://cdn.pixabay.com/photo/2023/05/28/14/13/ai-generated-8023787_1280.jpg",
    ingredients: [
      "Pizza dough (store-bought or homemade)",
      "1/2 cup pizza sauce",
      "200g fresh mozzarella cheese",
      "Fresh basil leaves",
      "1 tbsp olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Preheat oven to 250°C.",
      "Roll out the pizza dough on a floured surface.",
      "Spread pizza sauce evenly over the dough.",
      "Add sliced mozzarella cheese on top.",
      "Bake for 7–10 minutes until crust is golden and cheese is bubbling.",
      "Garnish with fresh basil leaves and drizzle with olive oil before serving."
    ]
  },
  "Creamy Mushroom Pasta": {
  title: "Creamy Mushroom Pasta",
  image: "https://cdn.pixabay.com/photo/2025/06/02/15/13/pasta-9637406_1280.jpg",
  ingredients: [
    "200g pasta",
    "200g mushrooms, sliced",
    "2 tbsp butter",
    "2 cloves garlic, minced",
    "1 cup cream",
    "1/2 cup grated parmesan",
    "Salt and pepper to taste",
    "Fresh parsley for garnish"
  ],
  instructions: [
    "Cook pasta according to package instructions.",
    "In a pan, melt butter and sauté garlic until fragrant.",
    "Add mushrooms and cook until golden.",
    "Pour in cream and simmer for 3–4 minutes.",
    "Add cooked pasta and parmesan, toss to coat.",
    "Season with salt and pepper, garnish with parsley, and serve."
  ]
},
"Palak Paneer": {
  title: "Palak Paneer",
  image: "https://media.istockphoto.com/id/669280812/photo/tasty-palak-paneer-served-with-nan-naan-roti-chapati-fulka-tandoori-naan-indian-bread.jpg?s=612x612&w=0&k=20&c=Do8EpmmcUEHeKC6VQhmHtWTWr8KSdpeaFNGY2vQqWNs=",
  ingredients: [
    "200g spinach (palak), blanched and pureed",
    "150g paneer cubes",
    "2 tbsp butter or ghee",
    "1 onion, finely chopped",
    "2 tomatoes, pureed",
    "2 green chilies, chopped",
    "1 tsp ginger-garlic paste",
    "1 tsp cumin seeds",
    "1 tsp garam masala",
    "1/2 tsp turmeric powder",
    "Salt to taste"
  ],
  instructions: [
    "Heat butter in a pan, add cumin seeds.",
    "Add onions and sauté until golden.",
    "Add ginger-garlic paste, tomatoes, green chilies, and spices.",
    "Cook until oil separates, then add spinach puree.",
    "Add paneer cubes and simmer for 5–7 minutes.",
    "Serve hot with naan or roti."
  ]
},
"Channa Masala": {
  title: "Channa Masala",
  image: "https://media.istockphoto.com/id/1182758935/photo/homemade-indian-chickpea-chana-masala.jpg?s=612x612&w=0&k=20&c=t9hk82loyPEu37eFnA8v-oKGscX4_ektoiwUsXVsegs=",
  ingredients: [
    "2 cups boiled chickpeas",
    "2 onions, finely chopped",
    "2 tomatoes, pureed",
    "2 green chilies, chopped",
    "1 tsp ginger-garlic paste",
    "1 tsp cumin seeds",
    "1 tsp coriander powder",
    "1 tsp garam masala",
    "1/2 tsp turmeric powder",
    "1 tsp chili powder",
    "2 tbsp oil",
    "Salt to taste"
  ],
  instructions: [
    "Heat oil in a pan, add cumin seeds.",
    "Add onions and sauté until golden brown.",
    "Add ginger-garlic paste, tomatoes, and spices.",
    "Cook until the masala thickens.",
    "Add boiled chickpeas and a little water.",
    "Simmer for 10 minutes and serve hot with rice or roti."
  ]
},
"Butter Chicken": {
  title: "Butter Chicken",
  image: "https://cdn.pixabay.com/photo/2020/05/10/13/53/naan-5154130_1280.jpg",
  ingredients: [
    "500g chicken (boneless, cubed)",
    "2 tbsp butter",
    "1 cup tomato puree",
    "1/2 cup cream",
    "1 tsp ginger-garlic paste",
    "1 tsp garam masala",
    "Salt to taste"
  ],
  instructions: [
    "Heat butter in a pan and sauté ginger-garlic paste.",
    "Add chicken cubes and cook until browned.",
    "Pour in tomato puree and cook until oil separates.",
    "Add cream, garam masala, and salt.",
    "Simmer for 5 minutes and serve hot with naan or rice."
  ]
},
"Beef Tacos": {
  title: "Beef Tacos",
  image: "https://cdn.pixabay.com/photo/2024/06/06/11/53/ai-generated-8812572_1280.jpg",
  ingredients: [
    "250g ground beef",
    "Taco shells",
    "1 onion (chopped)",
    "1 tomato (chopped)",
    "1 cup lettuce (shredded)",
    "Cheese for topping",
    "Taco seasoning"
  ],
  instructions: [
    "Cook ground beef in a skillet until browned.",
    "Add taco seasoning and mix well.",
    "Warm taco shells in the oven.",
    "Fill shells with beef, lettuce, tomato, and cheese.",
    "Serve immediately."
  ]
},
"Tiramisu": {
  title: "Tiramisu",
  image: "https://cdn.pixabay.com/photo/2023/10/26/14/31/cake-8342822_1280.jpg",
  ingredients: [
    "200g ladyfinger biscuits",
    "250g mascarpone cheese",
    "1 cup strong coffee",
    "1/2 cup sugar",
    "2 tbsp cocoa powder",
    "2 eggs (separated)"
  ],
  instructions: [
    "Dip ladyfinger biscuits in coffee and layer in a dish.",
    "Whisk egg yolks with sugar, then fold in mascarpone.",
    "Beat egg whites until stiff and fold into the mixture.",
    "Spread cream over the biscuit layer and repeat.",
    "Dust with cocoa powder and chill before serving."
  ]
},
 "Vegetable Biryani": {
    title: "Vegetable Biryani",
    image: "https://cdn.pixabay.com/photo/2024/01/18/17/23/ai-generated-8517268_1280.jpg",
    ingredients: [
      "2 cups basmati rice",
      "1 cup mixed vegetables (carrot, beans, peas)",
      "2 tbsp ghee or oil",
      "1 onion, sliced",
      "2 tomatoes, chopped",
      "1 tsp ginger-garlic paste",
      "2 tsp biryani masala",
      "1/2 tsp turmeric powder",
      "1/2 tsp chili powder",
      "Salt to taste",
      "Fresh coriander and mint leaves"
    ],
    instructions: [
      "Wash and soak basmati rice for 30 minutes.",
      "Heat ghee/oil in a pan, sauté onions until golden brown.",
      "Add ginger-garlic paste, tomatoes, and spices. Cook until oil separates.",
      "Add vegetables and stir-fry for 3–4 minutes.",
      "Add rice and water (1:2 ratio), cook until rice is fluffy.",
      "Garnish with coriander and mint leaves, serve hot."
    ]
  },

  "Paneer Butter Masala": {
    title: "Paneer Butter Masala",
    image: "https://cdn.pixabay.com/photo/2022/03/02/12/42/paneer-7043099_1280.jpg",
    ingredients: [
      "200g paneer, cubed",
      "2 tbsp butter",
      "1 onion, chopped",
      "2 tomatoes, pureed",
      "1 tbsp ginger-garlic paste",
      "1/2 cup cream",
      "1 tsp garam masala",
      "1 tsp chili powder",
      "1/2 tsp turmeric powder",
      "Salt to taste",
      "Fresh coriander leaves"
    ],
    instructions: [
      "Heat butter in a pan, sauté onions until soft.",
      "Add ginger-garlic paste, cook for 1 minute.",
      "Add tomato puree, spices, and cook until oil separates.",
      "Add paneer cubes and cream, simmer for 5 minutes.",
      "Garnish with coriander and serve with naan or rice."
    ]
  },

  "Mushroom Risotto": {
    title: "Mushroom Risotto",
    image: "https://cdn.pixabay.com/photo/2019/09/06/19/29/rice-4457143_1280.jpg",
    ingredients: [
      "1 cup arborio rice",
      "200g mushrooms, sliced",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "3 cups vegetable stock",
      "1/2 cup white wine (optional)",
      "2 tbsp butter",
      "1/4 cup parmesan cheese",
      "Salt and pepper to taste",
      "Fresh parsley for garnish"
    ],
    instructions: [
      "Heat butter in a pan, sauté onions and garlic until soft.",
      "Add mushrooms and cook until tender.",
      "Add rice and toast for 1–2 minutes.",
      "Pour in wine (if using) and let it evaporate.",
      "Gradually add vegetable stock, stirring until absorbed.",
      "When rice is creamy, stir in parmesan cheese.",
      "Season with salt, pepper, and garnish with parsley."
    ]
  },
  "Vegetable Stir Fry": {
  title: "Vegetable Stir Fry",
  image: "https://cdn.pixabay.com/photo/2011/05/25/14/49/fry-up-7627_1280.jpg",
  ingredients: [
    "2 cups mixed vegetables (broccoli, carrots, bell peppers)",
    "2 tbsp soy sauce",
    "1 tbsp olive oil",
    "1 tsp ginger, grated",
    "1 clove garlic, minced",
    "Salt and pepper to taste"
  ],
  instructions: [
    "Heat olive oil in a large pan over medium heat.",
    "Add garlic and ginger, sauté for 1 minute.",
    "Add vegetables and stir fry for 5–7 minutes until tender-crisp.",
    "Pour in soy sauce and toss to coat evenly.",
    "Season with salt and pepper to taste.",
    "Serve hot with rice or noodles."
  ]
},

"Stuffed Bell Peppers": {
  title: "Stuffed Bell Peppers",
  image: "https://cdn.pixabay.com/photo/2017/04/24/10/13/stuffed-pepper-2255998_1280.jpg",
  ingredients: [
    "4 large bell peppers",
    "1 cup cooked rice",
    "1/2 cup corn",
    "1/2 cup black beans",
    "1/2 cup shredded cheese",
    "Salt and pepper to taste"
  ],
  instructions: [
    "Preheat oven to 180°C (350°F).",
    "Cut the tops off bell peppers and remove seeds.",
    "In a bowl, mix cooked rice, corn, black beans, and cheese.",
    "Stuff the mixture into each bell pepper.",
    "Place peppers in a baking dish and bake for 25–30 minutes.",
    "Serve hot, optionally with salsa or sour cream."
  ]
},
"Vegan Tacos": {
  title: "Vegan Tacos",
  image: "https://media.istockphoto.com/id/1155044772/photo/vegan-tortillas-with-quinoa-asparagus-beans-vegetables-and-guacamole.jpg?s=612x612&w=0&k=20&c=-y7QWyuZ0jOzwelcDTterjpQc59rTTrdI59W8v1euX8=",
  ingredients: [
    "8 small corn tortillas",
    "1 cup cooked quinoa",
    "1 cup black beans, drained and rinsed",
    "1 cup diced tomatoes",
    "1/2 cup corn kernels",
    "1 avocado, sliced",
    "1/4 cup fresh cilantro, chopped",
    "1 lime, cut into wedges",
    "1 tbsp olive oil",
    "Salt and pepper to taste"
  ],
  instructions: [
    "Heat olive oil in a pan over medium heat.",
    "Add black beans, corn, and diced tomatoes; cook for 5 minutes.",
    "Season with salt and pepper.",
    "Warm the tortillas in a separate pan or microwave.",
    "Fill tortillas with cooked quinoa and bean mixture.",
    "Top with avocado slices and fresh cilantro.",
    "Serve with lime wedges on the side."
  ]
},
"Lentil Soup": {
  title: "Lentil Soup",
  image: "https://media.istockphoto.com/id/1338761238/photo/moroccan-sweet-potato-lentil-soup-garnished-with-fresh-herbs.jpg?s=612x612&w=0&k=20&c=NWEP3cqCrwurp9SOYzKf-lS2kLH8581YC4p2WSgMxto=",
  ingredients: [
    "1 cup red lentils, rinsed",
    "1 onion, chopped",
    "2 carrots, diced",
    "2 cloves garlic, minced",
    "1 tsp cumin powder",
    "1 tsp turmeric",
    "4 cups vegetable broth",
    "2 tbsp olive oil",
    "Salt and pepper to taste",
    "Fresh parsley for garnish"
  ],
  instructions: [
    "Heat olive oil in a large pot over medium heat.",
    "Add onions, carrots, and garlic, sauté until softened.",
    "Stir in cumin and turmeric, cooking for 1 minute.",
    "Add lentils and vegetable broth, bring to a boil.",
    "Reduce heat and simmer for 25–30 minutes until lentils are tender.",
    "Season with salt and pepper to taste.",
    "Garnish with fresh parsley before serving."
  ]
},


"Vegan Buddha Bowl": {
  title: "Vegan Buddha Bowl",
  image: "https://media.istockphoto.com/id/1047798504/photo/bowl-dish-with-brown-rice-cucumber-tomato-green-peas-red-cabbage-chickpea-fresh-lettuce-salad.jpg?s=612x612&w=0&k=20&c=xAXkGII7E_NJ_JH2Sz9oy307EbowN5u_UODDM1K019g=",
  ingredients: [
    "1 cup cooked brown rice",
    "1/2 cup chickpeas (cooked)",
    "1/4 cup cucumber (sliced)",
    "1/4 cup cherry tomatoes (halved)",
    "1/4 cup green peas",
    "1/4 cup shredded red cabbage",
    "Lettuce leaves",
    "2 tbsp tahini dressing"
  ],
  instructions: [
    "Arrange brown rice, chickpeas, cucumber, tomatoes, peas, and cabbage in a bowl.",
    "Add lettuce leaves on the side.",
    "Drizzle with tahini dressing and serve fresh."
  ]
},

"Vegan Pad Thai": {
  title: "Vegan Pad Thai",
  image: "https://media.istockphoto.com/id/1829507974/photo/sesame-peanut-noodles.jpg?s=612x612&w=0&k=20&c=PhAjiqnQw_ARFWyAqgZZz89XT6Wj3dPptw8i_GGWSvg=",
  ingredients: [
    "200g rice noodles",
    "1 cup tofu cubes",
    "1 cup bean sprouts",
    "1/4 cup peanuts (crushed)",
    "1/4 cup spring onions (chopped)",
    "2 tbsp soy sauce",
    "1 tbsp lime juice",
    "1 tbsp sesame oil"
  ],
  instructions: [
    "Cook rice noodles as per packet instructions.",
    "Stir-fry tofu until golden.",
    "Add noodles, bean sprouts, soy sauce, lime juice, and sesame oil.",
    "Mix well and garnish with crushed peanuts and spring onions."
  ]
},

"Roasted Cauliflower Curry": {
  title: "Roasted Cauliflower Curry",
  image: "https://media.istockphoto.com/id/598701528/photo/cauliflower-in-curry-sauce-close-up-horizontal.jpg?s=612x612&w=0&k=20&c=EisoiPRsBCbdcZhlUrcvL5PVA94MBDWez_pP-fuLjQY=",
  ingredients: [
    "1 medium cauliflower (florets)",
    "2 tbsp olive oil",
    "1 onion (chopped)",
    "2 garlic cloves (minced)",
    "1 tbsp curry powder",
    "1 tsp turmeric powder",
    "1 cup coconut milk",
    "1 cup vegetable broth"
  ],
  instructions: [
    "Toss cauliflower florets with olive oil and roast at 200°C for 20 minutes.",
    "In a pan, sauté onion and garlic.",
    "Add curry powder, turmeric, coconut milk, and broth.",
    "Stir in roasted cauliflower and simmer for 10 minutes before serving."
  ]
},
"Grilled Chicken with Quinoa Salad": {
  title: "Grilled Chicken with Quinoa Salad",
  image: "https://media.istockphoto.com/id/506583996/photo/grilled-chicken-with-quinoa-and-brown-rice-salad.jpg?s=612x612&w=0&k=20&c=mgAqaQ28v4V8r4E5jVVI7DXYmAEAjkI3d7rVXsTSb4U=",
  ingredients: [
    "200g grilled chicken breast",
    "1 cup cooked quinoa",
    "1/2 cup brown rice",
    "1/2 cucumber, diced",
    "1/2 cup cherry tomatoes, halved",
    "1/4 cup fresh parsley, chopped",
    "2 tbsp olive oil",
    "1 tbsp lemon juice",
    "Salt and pepper to taste"
  ],
  instructions: [
    "Cook quinoa and brown rice according to package instructions.",
    "Grill chicken breast until cooked through and slice.",
    "In a bowl, combine quinoa, brown rice, cucumber, tomatoes, and parsley.",
    "Add olive oil, lemon juice, salt, and pepper; toss to combine.",
    "Serve salad topped with sliced grilled chicken."
  ]
},
"Stuffed Bell Peppers": {
  title: "Stuffed Bell Peppers",
  image: "https://cdn.pixabay.com/photo/2017/04/24/10/13/stuffed-pepper-2255998_1280.jpg",
  ingredients: [
    "4 large bell peppers, tops cut off and seeds removed",
    "1 cup cooked quinoa",
    "1/2 cup black beans",
    "1/2 cup corn kernels",
    "1 small onion, chopped",
    "2 cloves garlic, minced",
    "1 cup diced tomatoes",
    "1 tsp cumin powder",
    "1/2 tsp chili powder",
    "Salt and pepper to taste",
    "1/2 cup shredded cheese (optional)"
  ],
  instructions: [
    "Preheat oven to 190°C (375°F).",
    "In a pan, sauté onions and garlic until translucent.",
    "Add cooked quinoa, black beans, corn, tomatoes, and spices; mix well.",
    "Stuff the bell peppers with the mixture.",
    "Place stuffed peppers in a baking dish and cover with foil.",
    "Bake for 30 minutes; remove foil and sprinkle cheese on top if using.",
    "Bake uncovered for another 10 minutes until peppers are tender.",
    "Serve hot."
  ]
},

"Vegan Buddha Bowl": {
  title: "Vegan Buddha Bowl",
  image: "https://media.istockphoto.com/id/1047798504/photo/bowl-dish-with-brown-rice-cucumber-tomato-green-peas-red-cabbage-chickpea-fresh-lettuce-salad.jpg?s=612x612&w=0&k=20&c=xAXkGII7E_NJ_JH2Sz9oy307EbowN5u_UODDM1K019g=",
  ingredients: [
    "1 cup cooked brown rice",
    "1/2 cup chickpeas",
    "1/2 cucumber, sliced",
    "1/2 cup cherry tomatoes, halved",
    "1/2 cup shredded red cabbage",
    "1/4 cup green peas",
    "1/4 cup fresh lettuce",
    "2 tbsp tahini dressing",
    "Salt and pepper to taste"
  ],
  instructions: [
    "Arrange brown rice in a bowl.",
    "Top with chickpeas, cucumber, tomatoes, cabbage, peas, and lettuce.",
    "Drizzle tahini dressing over the bowl.",
    "Season with salt and pepper as desired.",
    "Serve immediately."
  ]
},

"Lentil Soup": {
  title: "Lentil Soup",
  image: "https://media.istockphoto.com/id/1338761238/photo/moroccan-sweet-potato-lentil-soup-garnished-with-fresh-herbs.jpg?s=612x612&w=0&k=20&c=NWEP3cqCrwurp9SOYzKf-lS2kLH8581YC4p2WSgMxto=",
  ingredients: [
    "1 cup red lentils, rinsed",
    "1 large sweet potato, peeled and diced",
    "1 onion, chopped",
    "2 cloves garlic, minced",
    "4 cups vegetable broth",
    "1 tsp ground cumin",
    "1/2 tsp smoked paprika",
    "Salt and pepper to taste",
    "Fresh herbs for garnish"
  ],
  instructions: [
    "In a large pot, sauté onions and garlic until fragrant.",
    "Add diced sweet potato, lentils, and spices; stir well.",
    "Pour in vegetable broth and bring to a boil.",
    "Reduce heat and simmer for 25-30 minutes until lentils and sweet potatoes are tender.",
    "Season with salt and pepper.",
    "Garnish with fresh herbs before serving."
  ]
},
"Zucchini Noodles with Pesto": {
  title: "Zucchini Noodles with Pesto",
  image: "https://media.istockphoto.com/id/866547842/photo/spaghetti-pesto-with-zucchini-still-life.jpg?s=612x612&w=0&k=20&c=SiHkMaZyy8UyXrFOiSY43lXXMNU9aORMPWPyoPrTxk8=",
  ingredients: [
    "2 medium zucchinis, spiralized",
    "1/4 cup pesto sauce",
    "1 tbsp olive oil",
    "1 clove garlic, minced",
    "Salt and pepper to taste",
    "Grated parmesan cheese (optional)"
  ],
  instructions: [
    "Heat olive oil in a pan over medium heat.",
    "Add minced garlic and sauté until fragrant.",
    "Add zucchini noodles and cook for 2-3 minutes until slightly tender.",
    "Remove from heat and toss noodles with pesto sauce.",
    "Season with salt and pepper.",
    "Serve topped with parmesan cheese if desired."
  ]
},

"Baked Salmon with Asparagus": {
  title: "Baked Salmon with Asparagus",
  image: "https://media.istockphoto.com/id/1461763640/photo/fried-salmon-fillet-asparagus-and-fried-tomatoes-on-wooden-background.jpg?s=612x612&w=0&k=20&c=L5sXBA-f5TPauqI5UGJ16MvYPETP5KD8Kx6YFNPVJj8=",
  ingredients: [
    "2 salmon fillets",
    "1 bunch asparagus, trimmed",
    "2 tbsp olive oil",
    "1 lemon, sliced",
    "Salt and pepper to taste",
    "1 tsp garlic powder"
  ],
  instructions: [
    "Preheat oven to 200°C (400°F).",
    "Place salmon and asparagus on a baking sheet.",
    "Drizzle olive oil over salmon and asparagus.",
    "Season with salt, pepper, and garlic powder.",
    "Place lemon slices on top of salmon.",
    "Bake for 15-20 minutes until salmon is cooked through and asparagus is tender.",
    "Serve hot."
  ]
},

"Mango Sticky Rice": {
  title: "Mango Sticky Rice",
  image: "https://media.istockphoto.com/id/1500081510/photo/thai-sweet-sticky-rice-with-mango.jpg?s=612x612&w=0&k=20&c=6lcckY9MQPT2z1qIaNAv9XXwz89kZ82lsUL040rYets=",
  ingredients: [
    "1 cup glutinous rice",
    "1 1/2 cups coconut milk",
    "1/2 cup sugar",
    "1/4 tsp salt",
    "2 ripe mangoes, peeled and sliced",
    "1 tbsp toasted sesame seeds (optional)"
  ],
  instructions: [
    "Rinse glutinous rice and soak in water for 1 hour.",
    "Steam rice for 20-25 minutes until tender.",
    "In a saucepan, heat coconut milk, sugar, and salt until sugar dissolves.",
    "Mix half of the coconut milk mixture with steamed rice and let it absorb.",
    "Serve sticky rice with sliced mango and drizzle remaining coconut milk on top.",
    "Sprinkle toasted sesame seeds if desired."
  ]
},
"Grilled Cheese": {
  title: "Grilled Cheese",
  image: "https://media.istockphoto.com/id/1079003392/photo/cheese-toast.jpg?s=612x612&w=0&k=20&c=vsugRVfW3JRaQQZOH6hiYOA1IID-H2rva2ek1IIOdBo=",
  ingredients: [
    "2 slices of bread",
    "2 slices of cheddar cheese",
    "1 tbsp butter"
  ],
  instructions: [
    "Heat a skillet over medium heat.",
    "Butter one side of each bread slice.",
    "Place one slice, butter side down, on the skillet.",
    "Add cheese slices on top of the bread in the skillet.",
    "Cover with the other bread slice, butter side up.",
    "Cook until golden brown, then flip and cook the other side until cheese melts.",
    "Serve hot."
  ]
},

"Chickpea Salad": {
  title: "Chickpea Salad",
  image: "https://media.istockphoto.com/id/663290162/photo/vegetarian-stew-with-chickpeas.jpg?s=612x612&w=0&k=20&c=xzf98TWYHAirWN2VJAIJrTB9vnyLEn-hJLBuGQ1Q4yw=",
  ingredients: [
    "1 can chickpeas, drained and rinsed",
    "1 cucumber, chopped",
    "1 tomato, chopped",
    "1/4 cup red onion, finely chopped",
    "2 tbsp olive oil",
    "1 tbsp lemon juice",
    "Salt and pepper to taste",
    "Fresh parsley for garnish"
  ],
  instructions: [
    "Combine chickpeas, cucumber, tomato, and onion in a bowl.",
    "Whisk olive oil, lemon juice, salt, and pepper together.",
    "Pour dressing over salad and toss to combine.",
    "Garnish with fresh parsley and serve."
  ]
},

"Egg Fried Rice": {
  title: "Egg Fried Rice",
  image: "https://media.istockphoto.com/id/945606006/photo/chicken-fried-rice.jpg?s=612x612&w=0&k=20&c=n3p_r97vJlp013wlxD5WyDYviR0ADj6LiS5QKOYYQLY=",
  ingredients: [
    "2 cups cooked rice (preferably cold)",
    "2 eggs, beaten",
    "1/2 cup mixed vegetables (carrots, peas, corn)",
    "2 tbsp soy sauce",
    "1 tbsp vegetable oil",
    "2 cloves garlic, minced",
    "2 green onions, chopped",
    "Salt and pepper to taste"
  ],
  instructions: [
    "Heat oil in a large pan or wok over medium heat.",
    "Add garlic and sauté until fragrant.",
    "Add mixed vegetables and cook until tender.",
    "Push veggies to one side, pour beaten eggs on the other side and scramble.",
    "Add rice and soy sauce, mix well with eggs and vegetables.",
    "Cook for 3-5 minutes, stirring frequently.",
    "Garnish with green onions, season with salt and pepper, and serve hot."
  ]
},
"Pasta Aglio e Olio": {
  title: "Pasta Aglio e Olio",
  image: "https://media.istockphoto.com/id/530003298/photo/spaghetti-aglio-e-olio-with-fresh-parsley.jpg?s=612x612&w=0&k=20&c=FdgD3w9RVZm1ceUhRSvT3HZBoyJNa2JEMgIg9A1RFRo=",
  ingredients: [
    "200g spaghetti",
    "4 cloves garlic, thinly sliced",
    "1/2 cup olive oil",
    "1/4 tsp red chili flakes",
    "1/4 cup fresh parsley, chopped",
    "Salt to taste",
    "Grated parmesan cheese (optional)"
  ],
  instructions: [
    "Cook spaghetti according to package instructions until al dente. Drain and set aside.",
    "Heat olive oil in a pan over medium heat.",
    "Add garlic and chili flakes, sauté until garlic is golden but not burnt.",
    "Add cooked spaghetti to the pan, toss to coat in oil and garlic.",
    "Season with salt, stir in parsley.",
    "Serve hot with parmesan cheese if desired."
  ]
},

"Banana Oat Pancakes": {
  title: "Banana Oat Pancakes",
  image: "https://media.istockphoto.com/id/1323567398/photo/banana-pancake-drenched-in-honey-or-maple-syrup-with-banana-slices-on-top.jpg?s=612x612&w=0&k=20&c=GwXiLNaT7sB25UOiGpe4LRgQSQoSooZYzQ1WCU5rsFI=",
  ingredients: [
    "2 ripe bananas",
    "1 cup rolled oats",
    "2 eggs",
    "1/2 tsp baking powder",
    "1/2 tsp cinnamon",
    "1 tsp vanilla extract",
    "Pinch of salt",
    "Butter or oil for cooking"
  ],
  instructions: [
    "Blend bananas, oats, eggs, baking powder, cinnamon, vanilla, and salt until smooth.",
    "Heat a non-stick pan over medium heat and lightly grease.",
    "Pour batter onto the pan to form pancakes.",
    "Cook for 2-3 minutes until bubbles form, then flip and cook for another 2 minutes.",
    "Serve warm with honey, syrup, or fresh fruit."
  ]
},

"Instant Ramen Up": {
  title: "Instant Ramen Up",
  image: "https://media.istockphoto.com/id/1173627362/photo/top-view-tom-yum-kung-on-wooden-background-its-local-in-thai-food-prawn-soup-is-popular-and.jpg?s=612x612&w=0&k=20&c=5fHlvVTTNkZre4TEK1RrgQ4Wj4-H0X1sJ30aT2qu1Ps=",
  ingredients: [
    "1 pack instant ramen noodles",
    "2 cups water",
    "1/2 cup mixed vegetables (carrots, peas, corn)",
    "1 egg",
    "1 green onion, sliced",
    "Soy sauce or chili sauce (optional)"
  ],
  instructions: [
    "Boil water in a pot and cook ramen noodles as per package instructions.",
    "Add mixed vegetables while noodles cook.",
    "In the last minute, crack in the egg and stir gently to poach.",
    "Add seasoning packets and stir well.",
    "Garnish with green onions and add soy or chili sauce as desired.",
    "Serve hot."
  ]
},
"Gulab Jamun": {
  title: "Gulab Jamun",
  image: "https://media.istockphoto.com/id/503178043/photo/gulab-jamun-in-sind.jpg?s=612x612&w=0&k=20&c=_6GqqLSh625s4W8VWB-jgSQG207zqaSU5OtU5hHkoy0=",
  ingredients: [
    "1 cup milk powder",
    "1/4 cup all-purpose flour",
    "2 tbsp ghee",
    "1/4 cup milk",
    "Oil for frying",
    "1 1/2 cups sugar",
    "1 1/2 cups water",
    "1/2 tsp cardamom powder",
    "Rose water (optional)"
  ],
  instructions: [
    "Mix milk powder, flour, and ghee in a bowl.",
    "Add milk gradually and knead to a soft dough.",
    "Divide dough into small balls without cracks.",
    "Heat oil on medium-low heat for frying.",
    "Fry balls until golden brown and remove.",
    "In another pan, boil sugar and water to make syrup; add cardamom and rose water.",
    "Soak fried balls in syrup for at least 30 minutes before serving."
  ]
},

"Mango Sticky Rice": {
  title: "Mango Sticky Rice",
  image: "https://media.istockphoto.com/id/1221196684/photo/ripe-mango-and-sticky-rice-with-coconut-milk-on-white-wood-background.jpg?s=612x612&w=0&k=20&c=jixDq_8b6dul_552fXGnSUoUUUoldOjpIiKOoj9XBHo=",
  ingredients: [
    "1 cup glutinous rice",
    "1 1/2 cups coconut milk",
    "1/2 cup sugar",
    "1/4 tsp salt",
    "2 ripe mangoes, peeled and sliced",
    "Sesame seeds for garnish"
  ],
  instructions: [
    "Soak glutinous rice for at least 3 hours, then steam until cooked.",
    "In a saucepan, heat coconut milk, sugar, and salt until dissolved.",
    "Pour half the coconut milk mixture over cooked rice and let it absorb.",
    "Serve sticky rice with sliced mango and drizzle remaining coconut milk on top.",
    "Sprinkle with toasted sesame seeds before serving."
  ]
},
"Classic Cheesecake": {
  title: "Classic Cheesecake",
  image: "https://media.istockphoto.com/id/947323980/photo/summer-berry-cheesecake-cut-into-slices.jpg?s=612x612&w=0&k=20&c=nPg_rmuGvs2dFNTxBagFMtRIWAQu9INy07qvRcZId4g=",
  ingredients: [
    "200g graham cracker crumbs",
    "100g melted butter",
    "900g cream cheese, softened",
    "1 cup sugar",
    "1 tsp vanilla extract",
    "3 eggs",
    "1 cup sour cream"
  ],
  instructions: [
    "Preheat oven to 160°C (320°F).",
    "Mix graham cracker crumbs with melted butter; press into the bottom of a springform pan.",
    "Beat cream cheese and sugar until smooth.",
    "Add eggs one at a time, then vanilla and sour cream; mix well.",
    "Pour filling over crust and bake for 55–60 minutes.",
    "Let cool and refrigerate for at least 4 hours before serving."
  ]
},
"Chocolate Brownies": {
  title: "Chocolate Brownies",
  image: "https://media.istockphoto.com/id/689260420/photo/delicious-homemade-brownie-with-chocolate-sauce-and-caramel-on-the-table-selective-focus.jpg?s=612x612&w=0&k=20&c=DckwrlL9Wr4oLBegrcjesdRL4ABzB8edODjPnT9EUxI=",
  ingredients: [
    "1/2 cup butter, melted",
    "1 cup sugar",
    "2 eggs",
    "1 tsp vanilla extract",
    "1/3 cup unsweetened cocoa powder",
    "1/2 cup all-purpose flour",
    "1/4 tsp salt",
    "1/4 tsp baking powder"
  ],
  instructions: [
    "Preheat oven to 175°C (350°F). Grease a baking pan.",
    "Mix melted butter, sugar, eggs, and vanilla in a bowl.",
    "Add cocoa, flour, salt, and baking powder; mix well.",
    "Pour batter into prepared pan.",
    "Bake for 20-25 minutes or until a toothpick comes out clean.",
    "Cool before cutting into squares."
  ]
},

"Fruit Custard": {
  title: "Fruit Custard",
  image: "https://media.istockphoto.com/id/1345537300/photo/mango-custard-with-fresh-strawberry.jpg?s=612x612&w=0&k=20&c=1NtCs6FkIRpedA3MBCzolFZWxYsoZ1V-np-X0CW-7cM=",
  ingredients: [
    "2 cups mixed fresh fruits (apple, banana, grapes, mango)",
    "2 cups milk",
    "3 tbsp custard powder",
    "4 tbsp sugar",
    "1/2 cup water"
  ],
  instructions: [
    "Mix custard powder and sugar with water to make a smooth paste.",
    "Boil milk and gradually add custard paste, stirring continuously.",
    "Cook until thickened and remove from heat.",
    "Let custard cool, then refrigerate.",
    "Add chopped fresh fruits to custard before serving."
  ]
},

"Panna Cotta": {
  title: "Panna Cotta",
  image: "https://media.istockphoto.com/id/1618651370/photo/panna-cotta-with-raspberry-jelly-and-mint-leaves-in-glass-glasses-on-a-white-table.jpg?s=612x612&w=0&k=20&c=kSQqCjQ4JRMqbFavN81JWZgzzFBNit_J7I60gPxfBQ8=",
  ingredients: [
    "2 cups heavy cream",
    "1/2 cup sugar",
    "1 tbsp gelatin powder",
    "1/4 cup cold water",
    "1 tsp vanilla extract",
    "Raspberry jelly and mint leaves for garnish"
  ],
  instructions: [
    "Sprinkle gelatin over cold water and let bloom for 5 minutes.",
    "Heat cream and sugar until sugar dissolves; do not boil.",
    "Remove from heat and stir in gelatin and vanilla until dissolved.",
    "Pour mixture into molds and refrigerate for 4 hours or until set.",
    "Serve chilled topped with raspberry jelly and mint leaves."
  ]
}
};

// Get popup elements
const popup = document.getElementById("recipe-popup");
const closeBtn = document.getElementById("close-popup");
const popupTitle = popup.querySelector(".popup-title");
const popupImage = popup.querySelector(".popup-image");
const popupIngredients = popup.querySelector(".ingredients");
const popupInstructions = popup.querySelector(".instructions");

// Open popup when clicking a recipe card
document.querySelectorAll(".recipe-card").forEach(card => {
  card.addEventListener("click", () => {
    const recipeName = card.querySelector("h3").textContent.trim();

    if (recipeDetails[recipeName]) {
      const data = recipeDetails[recipeName];

      // Set popup data
      popupTitle.textContent = data.title;
      popupImage.src = data.image;
      popupIngredients.innerHTML = data.ingredients.map(item => `<li>${item}</li>`).join("");
      popupInstructions.innerHTML = `
      <ol class="instructions-list">
      ${data.instructions.map(step => `<li>${step}</li>`).join("")}
      </ol>
      `;


      // Show popup
      popup.style.display = "flex";
    }
  });
});

// Close popup
closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// Close popup when clicking outside content
popup.addEventListener("click", e => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});
