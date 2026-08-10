import React from "react";

export type RecipeStatus = "Published" | "Draft" | "Flagged";

export interface Recipe {
  id: number;
  image: string;
  title: string;
  category: string;
  duration: string;
  author: string;
  authorImage: string;
  date: string;
  status: RecipeStatus;
}

export interface StatsCardData {
  id: number;
  title: string;
  value: string;
  icon: React.ReactNode;
}