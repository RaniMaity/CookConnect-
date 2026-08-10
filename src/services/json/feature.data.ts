import {
  GiChefToque,
  GiMeal,
} from "react-icons/gi";

import { FaShoppingBasket } from "react-icons/fa";

export const featureCards = [
  {
    id: 1,
    title: "Discover Recipes",
    description:
      "Explore thousands of chef-curated recipes tailored to your taste profile and dietary needs.",
    icon: GiChefToque,
    iconBg: "#EAF8EE",
    iconColor: "#173124",
  },
  {
    id: 2,
    title: "Plan Your Week",
    description:
      "Build smart weekly meal plans with AI recommendations that fit your schedule and reduce food waste.",
    icon: GiMeal,
    iconBg: "#FFF4E7",
    iconColor: "#C76D1F",
  },
  {
    id: 3,
    title: "AI Grocery Lists",
    description:
      "Generate organized grocery lists instantly from your selected recipes and meal plans.",
    icon: FaShoppingBasket,
    iconBg: "#EAF8EE",
    iconColor: "#173124",
  },
];