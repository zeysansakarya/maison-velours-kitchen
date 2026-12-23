window.MAISON_VELOURS_DATA = {
  restaurant: {
    name: "Maison Velours",
    cuisine: "French",
    description:
      "Maison Velours is a contemporary French bistro focused on classical technique, clean sauces, and seasonal produce. Our kitchen pairs crisp morning pastries and delicate starters with slow-braised mains and refined desserts, balancing traditional French pantry staples with disciplined portioning and prep timing."
  },
  stock: [
    { id: "butter", name: "Unsalted butter", quantity: 12000, unit: "g", minLevel: 2500, storageArea: "refrigerator" },
    { id: "flour", name: "Pastry & bread flour", quantity: 15000, unit: "g", minLevel: 3000, storageArea: "dry storage" },
    { id: "eggs", name: "Eggs", quantity: 240, unit: "pcs", minLevel: 60, storageArea: "refrigerator" },
    { id: "cream", name: "Heavy cream", quantity: 9000, unit: "ml", minLevel: 2000, storageArea: "refrigerator" },
    { id: "milk", name: "Whole milk", quantity: 12000, unit: "ml", minLevel: 2500, storageArea: "refrigerator" },
    { id: "onions", name: "Yellow onions", quantity: 14000, unit: "g", minLevel: 3000, storageArea: "dry storage" },
    { id: "beef", name: "Beef chuck", quantity: 10000, unit: "g", minLevel: 2500, storageArea: "refrigerator" },
    { id: "duck", name: "Duck legs", quantity: 60, unit: "pcs", minLevel: 15, storageArea: "freezer" },
    { id: "chicken", name: "Chicken thighs", quantity: 9000, unit: "g", minLevel: 2000, storageArea: "refrigerator" },
    { id: "white_fish", name: "White fish fillets", quantity: 7000, unit: "g", minLevel: 1500, storageArea: "freezer" },
    { id: "mussels", name: "Fresh mussels", quantity: 8000, unit: "g", minLevel: 2000, storageArea: "refrigerator" },
    { id: "gruyere", name: "Gruyere cheese", quantity: 5000, unit: "g", minLevel: 1200, storageArea: "refrigerator" },
    { id: "chevre", name: "Goat cheese", quantity: 4000, unit: "g", minLevel: 1000, storageArea: "refrigerator" },
    { id: "potatoes", name: "Yukon potatoes", quantity: 16000, unit: "g", minLevel: 3500, storageArea: "dry storage" },
    { id: "carrots", name: "Carrots", quantity: 9000, unit: "g", minLevel: 2000, storageArea: "refrigerator" },
    { id: "mushrooms", name: "Button mushrooms", quantity: 6000, unit: "g", minLevel: 1500, storageArea: "refrigerator" },
    { id: "tomatoes", name: "Ripe tomatoes", quantity: 8000, unit: "g", minLevel: 2000, storageArea: "refrigerator" },
    { id: "garlic", name: "Garlic", quantity: 2500, unit: "g", minLevel: 500, storageArea: "dry storage" },
    { id: "sugar", name: "Caster sugar", quantity: 10000, unit: "g", minLevel: 2000, storageArea: "dry storage" },
    { id: "dark_choc", name: "Dark chocolate", quantity: 5000, unit: "g", minLevel: 1200, storageArea: "dry storage" },
    { id: "almonds", name: "Almond flour", quantity: 4000, unit: "g", minLevel: 900, storageArea: "dry storage" },
    { id: "stock_broth", name: "Savory stock base", quantity: 15000, unit: "ml", minLevel: 3000, storageArea: "freezer" }
  ],
  menuItems: [
    {
      id: "soupe-oignon",
      name: "Soupe a l'Oignon Gratenee",
      category: "Starter",
      description: "Slow-caramelized onion broth topped with toasted baguette and melted Gruyere crust.",
      price: 11.5,
      prepTime: 12,
      photoPath: "images/soupe-oignon.jpg",
      recipe: [
        { ingredientId: "onions", amount: 220 },
        { ingredientId: "butter", amount: 30 },
        { ingredientId: "stock_broth", amount: 300 },
        { ingredientId: "gruyere", amount: 45 }
      ]
    },
    {
      id: "salade-chevre",
      name: "Salade de Chevre Chaud",
      category: "Starter",
      description: "Warm baked goat cheese over crisp greens, toasted walnuts, and light herb dressing.",
      price: 10.5,
      prepTime: 9,
      photoPath: "images/salade-chevre.jpg",
      recipe: [
        { ingredientId: "chevre", amount: 85 },
        { ingredientId: "butter", amount: 15 },
        { ingredientId: "garlic", amount: 5 }
      ]
    },
    {
      id: "moules-marinieres",
      name: "Moules Marinieres",
      category: "Starter",
      description: "Steamed mussels simmered with shallots, garlic, butter, and parsley broth.",
      price: 14.0,
      prepTime: 11,
      photoPath: "images/moules-marinieres.jpg",
      recipe: [
        { ingredientId: "mussels", amount: 450 },
        { ingredientId: "butter", amount: 35 },
        { ingredientId: "garlic", amount: 12 },
        { ingredientId: "stock_broth", amount: 120 }
      ]
    },
    {
      id: "veloute-champignons",
      name: "Veloute de Champignons",
      category: "Starter",
      description: "Silky mushroom cream soup finished with thyme and roasted garlic oil.",
      price: 9.5,
      prepTime: 10,
      photoPath: "images/veloute-champignons.jpg",
      recipe: [
        { ingredientId: "mushrooms", amount: 180 },
        { ingredientId: "cream", amount: 90 },
        { ingredientId: "butter", amount: 25 },
        { ingredientId: "stock_broth", amount: 220 }
      ]
    },
    {
      id: "quiche-lorraine",
      name: "Quiche Lorraine",
      category: "Starter",
      description: "Flaky shortcrust tart filled with savory custard, smoked trimmings, and cheese.",
      price: 10.0,
      prepTime: 8,
      photoPath: "images/quiche-lorraine.jpg",
      recipe: [
        { ingredientId: "flour", amount: 90 },
        { ingredientId: "eggs", amount: 2 },
        { ingredientId: "cream", amount: 100 },
        { ingredientId: "gruyere", amount: 40 }
      ]
    },
    {
      id: "boeuf-bourguignon",
      name: "Boeuf Bourguignon",
      category: "Main",
      description: "Braised beef chuck slow-cooked with pearl onions, carrots, mushrooms, and rich jus.",
      price: 24.5,
      prepTime: 18,
      photoPath: "images/boeuf-bourguignon.jpg",
      recipe: [
        { ingredientId: "beef", amount: 240 },
        { ingredientId: "carrots", amount: 80 },
        { ingredientId: "mushrooms", amount: 70 },
        { ingredientId: "stock_broth", amount: 180 }
      ]
    },
    {
      id: "canard-confit",
      name: "Confit de Canard",
      category: "Main",
      description: "Crisp-skinned duck leg served with golden herb potatoes and reduction sauce.",
      price: 26.0,
      prepTime: 16,
      photoPath: "images/canard-confit.jpg",
      recipe: [
        { ingredientId: "duck", amount: 1 },
        { ingredientId: "potatoes", amount: 200 },
        { ingredientId: "garlic", amount: 8 }
      ]
    },
    {
      id: "coq-au-vin",
      name: "Coq au Vin Tradition",
      category: "Main",
      description: "Tender chicken thighs braised in aromatic herb stock with mushrooms and onions.",
      price: 21.0,
      prepTime: 17,
      photoPath: "images/coq-au-vin.jpg",
      recipe: [
        { ingredientId: "chicken", amount: 230 },
        { ingredientId: "onions", amount: 75 },
        { ingredientId: "mushrooms", amount: 75 },
        { ingredientId: "stock_broth", amount: 170 }
      ]
    },
    {
      id: "sole-meuniere",
      name: "Sole Meuniere",
      category: "Main",
      description: "Pan-seared white fish fillet basted with foaming brown butter, lemon, and capers.",
      price: 25.5,
      prepTime: 13,
      photoPath: "images/sole-meuniere.jpg",
      recipe: [
        { ingredientId: "white_fish", amount: 220 },
        { ingredientId: "butter", amount: 45 },
        { ingredientId: "flour", amount: 25 }
      ]
    },
    {
      id: "steak-frites",
      name: "Steak Frites Bearnaise",
      category: "Main",
      description: "Seared beef cut paired with double-fried potatoes and warm tarragon emulsion.",
      price: 27.0,
      prepTime: 15,
      photoPath: "images/steak-frites.jpg",
      recipe: [
        { ingredientId: "beef", amount: 230 },
        { ingredientId: "potatoes", amount: 240 },
        { ingredientId: "eggs", amount: 1 },
        { ingredientId: "butter", amount: 30 }
      ]
    },
    {
      id: "ratatouille-nicoise",
      name: "Ratatouille Nicoise",
      category: "Main",
      description: "Layered summer vegetables roasted with tomatoes, garlic, and Provençal herbs.",
      price: 17.5,
      prepTime: 14,
      photoPath: "images/ratatouille-nicoise.jpg",
      recipe: [
        { ingredientId: "tomatoes", amount: 220 },
        { ingredientId: "onions", amount: 80 },
        { ingredientId: "garlic", amount: 10 },
        { ingredientId: "butter", amount: 20 }
      ]
    },
    {
      id: "hachis-parmentier",
      name: "Hachis Parmentier",
      category: "Main",
      description: "Savory minced beef bake crowned with buttery whipped potato gratin.",
      price: 19.5,
      prepTime: 15,
      photoPath: "images/hachis-parmentier.jpg",
      recipe: [
        { ingredientId: "beef", amount: 200 },
        { ingredientId: "potatoes", amount: 230 },
        { ingredientId: "butter", amount: 35 },
        { ingredientId: "milk", amount: 70 }
      ]
    },
    {
      id: "gratin-dauphinois",
      name: "Gratin Dauphinois",
      category: "Side",
      description: "Thinly sliced potatoes baked in garlic-infused cream until tender and golden.",
      price: 8.5,
      prepTime: 12,
      photoPath: "images/gratin-dauphinois.jpg",
      recipe: [
        { ingredientId: "potatoes", amount: 210 },
        { ingredientId: "cream", amount: 110 },
        { ingredientId: "garlic", amount: 6 },
        { ingredientId: "butter", amount: 15 }
      ]
    },
    {
      id: "puree-robuchon",
      name: "Puree de Pommes de Terre",
      category: "Side",
      description: "Ultra-smooth whipped potatoes enriched with cold butter and warm milk.",
      price: 8.0,
      prepTime: 10,
      photoPath: "images/puree-robuchon.jpg",
      recipe: [
        { ingredientId: "potatoes", amount: 200 },
        { ingredientId: "butter", amount: 60 },
        { ingredientId: "milk", amount: 60 }
      ]
    },
    {
      id: "croissant-beurre",
      name: "Croissant au Beurre",
      category: "Pastry",
      description: "Laminated yeast pastry with honeycomb interior and crisp cultured-butter layers.",
      price: 5.5,
      prepTime: 6,
      photoPath: "images/croissant-beurre.jpg",
      recipe: [
        { ingredientId: "flour", amount: 85 },
        { ingredientId: "butter", amount: 45 },
        { ingredientId: "milk", amount: 35 },
        { ingredientId: "sugar", amount: 12 }
      ]
    },
    {
      id: "crepes-suzette",
      name: "Crepes Suzette",
      category: "Dessert",
      description: "Delicate folded crepes glazed in citrus butter sauce with warm zest.",
      price: 11.0,
      prepTime: 9,
      photoPath: "images/crepes-suzette.jpg",
      recipe: [
        { ingredientId: "flour", amount: 75 },
        { ingredientId: "eggs", amount: 2 },
        { ingredientId: "milk", amount: 140 },
        { ingredientId: "butter", amount: 35 },
        { ingredientId: "sugar", amount: 30 }
      ]
    },
    {
      id: "creme-brulee",
      name: "Creme Brulee Vanille",
      category: "Dessert",
      description: "Baked vanilla bean custard beneath a brittle caramelized sugar shell.",
      price: 9.5,
      prepTime: 7,
      photoPath: "images/creme-brulee.jpg",
      recipe: [
        { ingredientId: "cream", amount: 180 },
        { ingredientId: "eggs", amount: 3 },
        { ingredientId: "sugar", amount: 45 }
      ]
    },
    {
      id: "mousse-chocolat",
      name: "Mousse au Chocolat Noir",
      category: "Dessert",
      description: "Airy dark chocolate mousse folded with whipped cream and a pinch of sea salt.",
      price: 9.0,
      prepTime: 7,
      photoPath: "images/mousse-chocolat.jpg",
      recipe: [
        { ingredientId: "dark_choc", amount: 95 },
        { ingredientId: "eggs", amount: 2 },
        { ingredientId: "cream", amount: 80 },
        { ingredientId: "sugar", amount: 20 }
      ]
    },
    {
      id: "tarte-tatin",
      name: "Tarte Tatin Maison",
      category: "Dessert",
      description: "Upside-down caramelized fruit tart served warm with a spoon of cream.",
      price: 10.5,
      prepTime: 10,
      photoPath: "images/tarte-tatin.jpg",
      recipe: [
        { ingredientId: "flour", amount: 80 },
        { ingredientId: "butter", amount: 50 },
        { ingredientId: "sugar", amount: 60 },
        { ingredientId: "cream", amount: 40 }
      ]
    },
    {
      id: "macarons-assortis",
      name: "Macarons Parisiens",
      category: "Dessert",
      description: "Crisp almond meringue shells paired with smooth ganache and fruit fillings.",
      price: 12.0,
      prepTime: 6,
      photoPath: "images/macarons-assortis.jpg",
      recipe: [
        { ingredientId: "almonds", amount: 75 },
        { ingredientId: "sugar", amount: 80 },
        { ingredientId: "eggs", amount: 2 },
        { ingredientId: "dark_choc", amount: 35 }
      ]
    }
  ]
};
