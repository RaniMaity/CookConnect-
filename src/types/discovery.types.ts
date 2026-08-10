export interface DiscoveryRecipe {
  id: string;
  title: string;
  description?: string | null;
  image_url: string;
  cook_time_min?: number;
  prep_time_min?: number;
  cooking_time?: number;
  cuisine_type?: string;
  category?: string;
  tags?: string[] | null;
  creatorName?: string;
  creatorAvatar?: string;
  users?: { name?: string; profilePic?: string };
}
