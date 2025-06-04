// app/actions/getBlogPosts.ts (example name/path)

import axios from "axios";

/** Minimal type for your WP data */
export interface BlogPost {
  id: string;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  date: string;
  featured_media: any; // or refine as needed
}

/**
 * Fetches all published blog posts from your WordPress site.
 * This is "client-safe" if your WP endpoint is public.
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const postsUrl = process.env.NEXT_PUBLIC_CLOUDWAYS_POSTS_URL; 
    if (!postsUrl) {
      console.warn("NEXT_PUBLIC_CLOUDWAYS_POSTS_URL is not defined!");
      return [];
    }

    const response = await axios.get(postsUrl);
    if (!Array.isArray(response.data)) {
      console.error("Invalid data format from WP. Expected an array.");
      return [];
    }
    return response.data as BlogPost[];
  } catch (error) {
    console.error("Error fetching WP posts:", error);
    return [];
  }
}
