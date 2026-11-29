
export const dishes = [
  {
    id: "dish-001",
    categoryId: "starters",
    name: "Burrata & Heirloom Tomatoes",
    description:
      "Creamy burrata, seasonal tomatoes, fresh basil and aged balsamic.",
    price: 16,
    image: "/public/starters/burrata-tomatoes.jpg",
    tags: ["Vegetarian", "Chef's Choice"],
    allergens: ["Milk"],
    prepTime: 10,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-002",
    categoryId: "starters",
    name: "Tomato & Basil Bruschetta",
    description:
      "Toasted sourdough topped with ripe tomatoes, fresh basil and extra virgin olive oil.",
    price: 11,
    image: "/public/starters/tomato-bruschetta.jpg",
    tags: ["Vegetarian"],
    allergens: ["Gluten"],
    prepTime: 8,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-003",
    categoryId: "starters",
    name: "Truffle Arancini",
    description:
      "Golden risotto bites filled with cheese, finished with truffle cream and parmesan.",
    price: 14,
    image: "/public/starters/truffle-arancini.jpg",
    tags: ["Vegetarian", "Chef's Choice"],
    allergens: ["Milk", "Gluten", "Eggs"],
    prepTime: 12,
    isFeatured: true,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-004",
    categoryId: "starters",
    name: "Crispy Calamari",
    description:
      "Lightly fried calamari served with lemon wedges and a creamy garlic aioli.",
    price: 15,
    image: "/public/starters/crispy-calamari.jpg",
    tags: ["Seafood"],
    allergens: ["Molluscs", "Eggs", "Gluten"],
    prepTime: 12,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-005",
    categoryId: "starters",
    name: "Garlic Butter Shrimp",
    description:
      "Juicy shrimp sautéed in garlic butter with fresh parsley and a hint of lemon.",
    price: 17,
    image: "/public/starters/garlic-butter-shrimp.jpg",
    tags: ["Seafood"],
    allergens: ["Crustaceans", "Milk"],
    prepTime: 15,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },


  {
    id: "dish-006",
    categoryId: "salads",
    name: "Peach & Burrata Salad",
    description:
      "Sweet grilled peaches, creamy burrata, fresh arugula and a delicate honey dressing.",
    price: 16,
    image: "/public/salads/peach-burrata-salad.jpg",
    tags: ["Vegetarian", "Chef's Choice"],
    allergens: ["Milk"],
    prepTime: 10,
    isFeatured: true,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-007",
    categoryId: "salads",
    name: "Roasted Beetroot Salad",
    description:
      "Slow-roasted beetroot with goat cheese, toasted walnuts and a light citrus dressing.",
    price: 13,
    image: "/public/salads/beetroot-salad.jpg",
    tags: ["Vegetarian"],
    allergens: ["Milk", "Tree Nuts"],
    prepTime: 10,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-008",
    categoryId: "salads",
    name: "Classic Chicken Caesar",
    description:
      "Grilled chicken breast, crisp romaine lettuce, parmesan and house-made Caesar dressing.",
    price: 15,
    image: "/public/salads/chicken-caesar-salad.jpg",
    tags: ["Popular"],
    allergens: ["Milk", "Eggs", "Fish", "Gluten"],
    prepTime: 12,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-009",
    categoryId: "salads",
    name: "Mediterranean Greek Salad",
    description:
      "Ripe tomatoes, cucumber, Kalamata olives, feta cheese and oregano dressing.",
    price: 13,
    image: "/public/salads/greek-salad.jpg",
    tags: ["Vegetarian"],
    allergens: ["Milk"],
    prepTime: 8,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-010",
    categoryId: "salads",
    name: "Grilled Shrimp & Avocado",
    description:
      "Grilled shrimp, ripe avocado, mixed greens and a refreshing lemon dressing.",
    price: 18,
    image: "/public/salads/shrimp-avocado-salad.jpg",
    tags: ["Seafood"],
    allergens: ["Crustaceans"],
    prepTime: 12,
    isFeatured: true,
    isPopular: false,
    isAvailable: true,
  },


  {
    id: "dish-011",
    categoryId: "soups",
    name: "Wild Mushroom Soup",
    description:
      "A velvety blend of wild mushrooms, fresh herbs and cream, finished with a drizzle of truffle oil.",
    price: 12,
    image: "/public/soups/mushroom-soup.jpg",
    tags: ["Vegetarian", "Chef's Choice"],
    allergens: ["Milk"],
    prepTime: 15,
    isFeatured: true,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-012",
    categoryId: "soups",
    name: "Roasted Tomato Soup",
    description:
      "Slow-roasted tomatoes blended with fresh basil, garlic and a touch of cream.",
    price: 10,
    image: "/public/soups/tomato-soup.jpg",
    tags: ["Vegetarian"],
    allergens: ["Milk"],
    prepTime: 12,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-013",
    categoryId: "soups",
    name: "Roasted Pumpkin Soup",
    description:
      "Silky roasted pumpkin soup with warm spices, toasted pumpkin seeds and cream.",
    price: 11,
    image: "/public/soups/pumpkin-soup.jpg",
    tags: ["Vegetarian"],
    allergens: ["Milk"],
    prepTime: 12,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-014",
    categoryId: "soups",
    name: "French Onion Soup",
    description:
      "Caramelized onions in a rich savory broth, topped with toasted bread and melted cheese.",
    price: 13,
    image: "/public/soups/french-onion-soup.jpg",
    tags: ["Chef's Choice"],
    allergens: ["Milk", "Gluten"],
    prepTime: 18,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-015",
    categoryId: "soups",
    name: "Seafood Bisque",
    description:
      "A rich and creamy seafood bisque with delicate shellfish flavors and fresh herbs.",
    price: 16,
    image: "/public/soups/seafood-bisque.jpg",
    tags: ["Seafood"],
    allergens: ["Crustaceans", "Milk"],
    prepTime: 18,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },



  {
    id: "dish-016",
    categoryId: "main-courses",
    name: "Filet Mignon",
    description:
      "Tender beef filet served with creamy mashed potatoes, seasonal vegetables and red wine jus.",
    price: 32,
    image: "/public/main-courses/filet-mignon.jpg",
    tags: ["Chef's Choice"],
    allergens: ["Milk"],
    prepTime: 25,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-017",
    categoryId: "main-courses",
    name: "Pan-Seared Salmon",
    description:
      "Perfectly seared salmon with roasted asparagus, lemon butter sauce and fresh herbs.",
    price: 26,
    image: "/public/main-courses/pan-seared-salmon.jpg",
    tags: ["Seafood", "Popular"],
    allergens: ["Fish", "Milk"],
    prepTime: 20,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-018",
    categoryId: "main-courses",
    name: "Herb-Roasted Chicken",
    description:
      "Oven-roasted chicken breast with fragrant herbs, golden potatoes and a light garlic sauce.",
    price: 22,
    image: "/public/main-courses/roasted-chicken-breast.jpg",
    tags: ["Chef's Choice"],
    allergens: ["Milk"],
    prepTime: 25,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-019",
    categoryId: "main-courses",
    name: "Duck Breast à l'Orange",
    description:
      "Pan-seared duck breast with a delicate orange glaze, roasted vegetables and aromatic herbs.",
    price: 29,
    image: "/public/main-courses/duck-breast.jpg",
    tags: ["Chef's Choice"],
    allergens: [],
    prepTime: 28,
    isFeatured: true,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-020",
    categoryId: "main-courses",
    name: "Slow-Braised Beef Short Ribs",
    description:
      "Slow-cooked beef ribs in a rich red wine sauce, served with silky potato purée.",
    price: 30,
    image: "/public/main-courses/braised-beef-short-ribs.jpg",
    tags: ["Chef's Choice"],
    allergens: ["Milk", "Celery", "Sulphites"],
    prepTime: 30,
    isFeatured: true,
    isPopular: false,
    isAvailable: true,
  },


  {
    id: "dish-021",
    categoryId: "pasta-risotto",
    name: "Truffle Tagliatelle",
    description:
      "Fresh tagliatelle tossed in a delicate truffle cream sauce with parmesan and herbs.",
    price: 21,
    image: "/public/pasta-risotto/truffle-pasta.jpg",
    tags: ["Vegetarian", "Chef's Choice"],
    allergens: ["Milk", "Gluten", "Eggs"],
    prepTime: 18,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-022",
    categoryId: "pasta-risotto",
    name: "Lobster Ravioli",
    description:
      "Delicate lobster-filled ravioli with a silky butter sauce, cherry tomatoes and fresh basil.",
    price: 27,
    image: "/public/pasta-risotto/lobster-ravioli.jpg",
    tags: ["Seafood", "Chef's Choice"],
    allergens: ["Crustaceans", "Milk", "Gluten", "Eggs"],
    prepTime: 22,
    isFeatured: true,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-023",
    categoryId: "pasta-risotto",
    name: "Seafood Linguine",
    description:
      "Linguine with fresh seafood, garlic, cherry tomatoes, parsley and extra virgin olive oil.",
    price: 24,
    image: "/public/pasta-risotto/seafood-linguine.jpg",
    tags: ["Seafood", "Popular"],
    allergens: ["Crustaceans", "Molluscs", "Gluten"],
    prepTime: 20,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-024",
    categoryId: "pasta-risotto",
    name: "Creamy Mushroom Risotto",
    description:
      "Slow-stirred arborio rice with wild mushrooms, parmesan and a touch of fresh thyme.",
    price: 19,
    image: "/public/pasta-risotto/mushroom-risotto.jpg",
    tags: ["Vegetarian"],
    allergens: ["Milk"],
    prepTime: 25,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-025",
    categoryId: "pasta-risotto",
    name: "Pappardelle Beef Ragù",
    description:
      "Wide ribbons of fresh pasta with slow-braised beef ragù, parmesan and aromatic herbs.",
    price: 23,
    image: "/public/pasta-risotto/pappardelle-ragu.jpg",
    tags: ["Chef's Choice"],
    allergens: ["Milk", "Gluten", "Eggs", "Celery"],
    prepTime: 22,
    isFeatured: true,
    isPopular: false,
    isAvailable: true,
  },


  {
    id: "dish-026",
    categoryId: "grills",
    name: "Rosemary Lamb Chops",
    description:
      "Tender lamb chops grilled with rosemary, garlic and olive oil, served with seasonal sides.",
    price: 31,
    image: "/public/grills/grilled-lamb-chops.jpg",
    tags: ["Chef's Choice", "Popular"],
    allergens: [],
    prepTime: 25,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-027",
    categoryId: "grills",
    name: "Grilled Ribeye Steak",
    description:
      "Juicy ribeye steak grilled to perfection with herb butter and roasted potatoes.",
    price: 34,
    image: "/public/grills/ribeye-steak.jpg",
    tags: ["Chef's Choice"],
    allergens: ["Milk"],
    prepTime: 25,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-028",
    categoryId: "grills",
    name: "Chargrilled King Prawns",
    description:
      "Large king prawns grilled with garlic butter, lemon and fresh parsley.",
    price: 28,
    image: "/public/grills/grilled-prawns.jpg",
    tags: ["Seafood"],
    allergens: ["Crustaceans", "Milk"],
    prepTime: 18,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-029",
    categoryId: "grills",
    name: "Mediterranean Chicken Skewers",
    description:
      "Marinated chicken skewers grilled with Mediterranean herbs and served with a refreshing dip.",
    price: 22,
    image: "/public/grills/chicken-skewers.jpg",
    tags: ["Popular"],
    allergens: ["Milk"],
    prepTime: 20,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-030",
    categoryId: "grills",
    name: "Grilled Seasonal Vegetables",
    description:
      "A colorful selection of grilled seasonal vegetables finished with olive oil and fresh herbs.",
    price: 17,
    image: "/public/grills/grilled-vegetables.jpg",
    tags: ["Vegetarian", "Vegan"],
    allergens: [],
    prepTime: 15,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },


  {
    id: "dish-031",
    categoryId: "desserts",
    name: "Classic Tiramisu",
    description:
      "Layers of espresso-soaked ladyfingers and mascarpone cream, finished with cocoa powder.",
    price: 12,
    image: "/public/desserts/tiramisu.jpg",
    tags: ["Popular", "Chef's Choice"],
    allergens: ["Milk", "Eggs", "Gluten"],
    prepTime: 5,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-032",
    categoryId: "desserts",
    name: "Chocolate Fondant",
    description:
      "Warm chocolate cake with a molten center, served with vanilla ice cream.",
    price: 13,
    image: "/public/desserts/chocolate-lava-cake.jpg",
    tags: ["Popular"],
    allergens: ["Milk", "Eggs", "Gluten"],
    prepTime: 12,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-033",
    categoryId: "desserts",
    name: "Vanilla Panna Cotta",
    description:
      "Silky vanilla panna cotta served with seasonal berries and a delicate fruit coulis.",
    price: 11,
    image: "/public/desserts/panna-cotta.jpg",
    tags: ["Vegetarian"],
    allergens: ["Milk"],
    prepTime: 5,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-034",
    categoryId: "desserts",
    name: "New York Cheesecake",
    description:
      "Rich and creamy baked cheesecake with a buttery biscuit base and berry sauce.",
    price: 12,
    image: "/public/desserts/new-york-cheesecake.jpg",
    tags: ["Popular"],
    allergens: ["Milk", "Eggs", "Gluten"],
    prepTime: 5,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-035",
    categoryId: "desserts",
    name: "Lemon Meringue Tart",
    description:
      "Buttery pastry filled with tangy lemon cream and topped with toasted meringue.",
    price: 11,
    image: "/public/desserts/lemon-tart.jpg",
    tags: ["Vegetarian"],
    allergens: ["Milk", "Eggs", "Gluten"],
    prepTime: 5,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },



  {
    id: "dish-036",
    categoryId: "drinks",
    name: "Strawberry Mint Lemonade",
    description:
      "Fresh strawberries, lemon juice and mint blended into a refreshing chilled drink.",
    price: 8,
    image: "/public/drinks/strawberry-lemonade.jpg",
    tags: ["Refreshing"],
    allergens: [],
    prepTime: 5,
    isFeatured: true,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-037",
    categoryId: "drinks",
    name: "Passion Fruit Iced Tea",
    description:
      "Chilled black tea infused with tropical passion fruit and a hint of citrus.",
    price: 7,
    image: "/public/drinks/passion-fruit-iced-tea.jpg",
    tags: ["Refreshing"],
    allergens: [],
    prepTime: 5,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },

  {
    id: "dish-038",
    categoryId: "drinks",
    name: "Tropical Mango Smoothie",
    description:
      "A smooth blend of ripe mango, yogurt and a touch of honey.",
    price: 9,
    image: "/public/drinks/mango-smoothie.jpg",
    tags: ["Vegetarian"],
    allergens: ["Milk"],
    prepTime: 5,
    isFeatured: false,
    isPopular: true,
    isAvailable: true,
  },

  {
    id: "dish-039",
    categoryId: "drinks",
    name: "Fresh Watermelon Cooler",
    description:
      "Fresh watermelon juice with lime and mint, served over ice.",
    price: 7,
    image: "/public/drinks/watermelon-juice.jpg",
    tags: ["Vegan", "Refreshing"],
    allergens: [],
    prepTime: 5,
    isFeatured: false,
    isPopular: false,
    isAvailable: true,
  },

  {
  id: "dish-040",
  categoryId: "drinks",
  name: "Iced Caramel Latte",
  description:
    "Chilled espresso blended with fresh milk, poured over ice, and finished with a smooth caramel drizzle.",
  price: 5.50,
  image: "/public/drinks/iced-caramel-latte.jpg",
  tags: ["Coffee", "Cold", "Popular"],
  allergens: ["Milk"],
  prepTime: 5,
  isFeatured: false,
  isPopular: true,
  isAvailable: true,
}


];
