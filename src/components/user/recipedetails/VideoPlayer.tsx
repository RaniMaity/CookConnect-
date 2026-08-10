"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import { useGetRecipeById } from "@/hooks/useRecipes";

import styles from "@/styles/HeroSection.module.css";

interface VideoPlayerProps {
  recipeId: string;
}

export default function VideoPlayer({
  recipeId,
}: VideoPlayerProps) {
  const { data: recipe, isPending } =
    useGetRecipeById(recipeId);

  const [playVideo, setPlayVideo] = useState(false);

  if (isPending) {
    return (
      <div
        className={`${styles.mediaCard} animate-pulse bg-muted`}
      />
    );
  }

  if (!recipe) return null;

  const hasVideo = Boolean(recipe.video_url);

  return (
    <div className={styles.mediaCard}>
      {playVideo && hasVideo ? (
        <video
          src={recipe.video_url}
          controls
          autoPlay
          className={styles.video}
        />
      ) : (
        <>
          <Image
            src={recipe.image_url || "/recipe-placeholder.jpg"}
            alt={recipe.title}
            fill
            priority
            className={styles.image}
          />

          <div className={styles.overlay} />

          {hasVideo && (
            <button
              className={styles.playButton}
              onClick={() => setPlayVideo(true)}
            >
              <span className={styles.playCircle}>
                <Play size={34} fill="currentColor" />
              </span>
            </button>
          )}

          <div className={styles.bottomContent}>
            <div className={styles.badges}>
              <span className={styles.trending}>
                {recipe.category}
              </span>

              <span className={styles.skill}>
                {recipe.difficulty}
              </span>
            </div>

            <h2 className={styles.recipeTitle}>
              {recipe.title}
            </h2>

            <div className={styles.meta}>
              <span>
                ⏱ {recipe.prep_time_min + recipe.cook_time_min} mins
              </span>

              <span>
                🍽 {recipe.servings} Servings
              </span>

              <span>
                🔥 {recipe.calories} kcal
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}