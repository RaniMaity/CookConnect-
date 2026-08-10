export interface SavedRecipe {
  id: string;
  title: string;
  image: string;
  author: string;
  authorAvatar: string;

  rating: number;
  cookingTime: string;
  difficulty: "Easy" | "Medium" | "Hard";

  likes: number;
  comments: number;

  tags: string[];

  savedAt: string;
}

export const savedRecipes: SavedRecipe[] = [
  {
    id: "1",
    title: "Creamy Garlic Pasta",
    image: "/assets/images/recipes/pasta.jpg",
    author: "Sophia Carter",
    authorAvatar: "/assets/images/avatar/avatar-1.jpg",

    rating: 4.8,
    cookingTime: "25 mins",
    difficulty: "Easy",

    likes: 182,
    comments: 31,

    tags: ["Italian", "Dinner"],

    savedAt: "2 days ago",
  },

  {
    id: "2",
    title: "Chicken Biryani",
    image: "/assets/images/recipes/biryani.jpg",
    author: "Rani Maity",
    authorAvatar: "/assets/images/avatar/avatar-2.jpg",

    rating: 4.9,
    cookingTime: "55 mins",
    difficulty: "Medium",

    likes: 420,
    comments: 64,

    tags: ["Indian", "Spicy"],

    savedAt: "Yesterday",
  },

  {
    id: "3",
    title: "Healthy Buddha Bowl",
    image: "/assets/images/recipes/buddha-bowl.jpg",
    author: "Emma Wilson",
    authorAvatar: "/assets/images/avatar/avatar-3.jpg",

    rating: 4.7,
    cookingTime: "20 mins",
    difficulty: "Easy",

    likes: 138,
    comments: 18,

    tags: ["Healthy", "Vegan"],

    savedAt: "5 days ago",
  },

  {
    id: "4",
    title: "Chocolate Lava Cake",
    image: "/assets/images/recipes/lava-cake.jpg",
    author: "James Smith",
    authorAvatar: "/assets/images/avatar/avatar-4.jpg",

    rating: 4.9,
    cookingTime: "40 mins",
    difficulty: "Medium",

    likes: 540,
    comments: 82,

    tags: ["Dessert", "Chocolate"],

    savedAt: "1 week ago",
  },

  {
    id: "5",
    title: "Thai Green Curry",
    image: "/assets/images/recipes/green-curry.jpg",
    author: "Ava Johnson",
    authorAvatar: "/assets/images/avatar/avatar-5.jpg",

    rating: 4.6,
    cookingTime: "35 mins",
    difficulty: "Medium",

    likes: 210,
    comments: 24,

    tags: ["Thai", "Curry"],

    savedAt: "2 weeks ago",
  },

  {
    id: "6",
    title: "Classic Caesar Salad",
    image: "/assets/images/recipes/caesar-salad.jpg",
    author: "Michael Brown",
    authorAvatar: "/assets/images/avatar/avatar-6.jpg",

    rating: 4.5,
    cookingTime: "15 mins",
    difficulty: "Easy",

    likes: 98,
    comments: 14,

    tags: ["Salad", "Healthy"],

    savedAt: "3 weeks ago",
  },
];