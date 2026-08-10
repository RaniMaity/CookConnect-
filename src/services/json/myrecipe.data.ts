 import  img1 from "@/img/biriyani (1) (1).png"
import  img2 from "@/img/waffle.jpg"
import img3 from "@/img/korean_dog (1).jpg"
 export const myRecipes = [
  {
    id: "1",
    title: "Belgian Waffles",
    image: img2,

    rating: 4.9,
    cookingTime: "20 mins",
    difficulty: "Easy",

    cuisine: "Belgian",
    mealType: "Breakfast",

    tags: ["Sweet", "Quick Meal"],

    likes: 248,
    comments: 36,

    publishedAt: "Jul 12",
  },

  {
    id: "2",
    title: "Korean Cheese Corn Dog",
    image: img3,

    rating: 4.8,
    cookingTime: "25 mins",
    difficulty: "Medium",

    cuisine: "Korean",
    mealType: "Snack",

    tags: ["Street Food", "Cheesy"],

    likes: 314,
    comments: 52,

    publishedAt: "Jul 15",
  },

   {
    id: "3",
    title: "Chicken Biryani",
    image: img1,

    rating: 4.8,
    cookingTime: "45 mins",
    difficulty: "Medium",

    cuisine: "Indian",
    mealType: "Lunch",

    tags: ["High Protein", "Spicy"],

    likes: 120,
    comments: 18,

    publishedAt: "Jul 10",
  },
];