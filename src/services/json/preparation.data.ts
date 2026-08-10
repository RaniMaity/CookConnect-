export const preparationData: any[] = [
  {
    recipeId: "1",

    totalTime: "1 hr 20 min",

    servings: 4,

    difficulty: "Easy",

    ingredients: [
      {
        name: "Chicken Breast",
        quantity: "500 g",
        checked: false,
      },
      {
        name: "Garlic",
        quantity: "4 cloves",
        checked: true,
      },
    ],

    steps: [
      {
        title: "Prepare Ingredients",

        description:
          "Wash and cut all vegetables before cooking.",

        duration: "10 min",

        status: "completed",
      },

      {
        title: "Cook Chicken",

        description:
          "Cook over medium heat until golden brown.",

        duration: "30 min",

        status: "active",
      },

      {
        title: "Serve",

        description:
          "Garnish and serve immediately.",

        duration: "5 min",

        status: "pending",
      },
    ],
  },

  {
    recipeId: "2",

    totalTime: "4 hr 35 min",

    servings: 6,

    difficulty: "Hard",

    ingredients: [
      {
        name: "Wagyu Short Ribs",
        quantity: "4 lbs",
        checked: false,
      },

      {
        name: "Cabernet Sauvignon",
        quantity: "750 ml",
        checked: false,
      },

      {
        name: "Herbs de Provence",
        quantity: "1 tbsp",
        checked: false,
      },
    ],

    steps: [
      {
        title: "The Sear",

        description:
          "Season ribs generously and sear until browned.",

        duration: "15 min",

        status: "completed",
      },

      {
        title: "The Braise",

        description:
          "Transfer ribs with wine into the oven.",

        duration: "4 hr",

        status: "active",
      },

      {
        title: "Reduction",

        description:
          "Reduce braising liquid until glossy.",

        duration: "20 min",

        status: "pending",
      },
    ],
  },
];