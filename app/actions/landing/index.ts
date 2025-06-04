/*
'use server';
import axios from 'axios';
import he from 'he'; // Import the he library for decoding HTML entities

export const onGetBlogPosts = async () => {
  try {
    const postArray: {
      id: string;
      title: string;
      image: string;
      content: string;
      createdAt: Date;
      slug: string; // Added the slug property
    }[] = [];

    const postsUrl = process.env.CLOUDWAYS_POSTS_URL || ""; // Fallback to empty string if undefined
    const fallbackImage = "/uploads/default-image.jpg"; // Fallback image for missing URLs

    if (!postsUrl) {
      console.warn("CLOUDWAYS_POSTS_URL is not defined.");
      return [];
    }

    const posts = await axios.get(postsUrl);

    for (const post of posts.data) {
      // Extract the first <img> tag's src attribute from content.rendered
      const imgRegex = /<img[^>]+src="([^">]+)"/;
      const imgMatch = post.content.rendered.match(imgRegex);
      const imageUrl = imgMatch ? imgMatch[1] : fallbackImage;

      const postObject = {
        id: post.id,
        title: he.decode(post.title.rendered), // Decode HTML entities in the title
        image: imageUrl, // Use extracted image or fallback
        content: he.decode(post.content.rendered), // Decode content if necessary
        createdAt: new Date(post.date),
        slug: post.slug, // Ensure the slug is included
        
      };

      postArray.push(postObject);
    }

    return postArray;
  } catch (error) {
    console.error("Error fetching blog posts:", error.message);
    return [];
  }
};
*/


/*

'use server';
import axios from 'axios';
import he from 'he';

interface BlogPost {
  id: string;
  title: string;
  image: string;
  content: string;
  createdAt: Date;
  slug: string;
}

const fetchBlogPosts = async (url: string): Promise<any> => {
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching blog posts:", error.message);
    throw new Error("Failed to fetch blog posts");
  }
};

export const onGetBlogPosts = async (): Promise<BlogPost[]> => {
  const postsUrl = process.env.CLOUDWAYS_POSTS_URL || "";
  const fallbackImage = "/uploads/default-image.jpg"; // Default fallback image

  if (!postsUrl) {
    console.warn("CLOUDWAYS_POSTS_URL is not defined.");
    return [];
  }

  try {
    // Fetch blog posts from the API
    const postsData = await fetchBlogPosts(postsUrl);

    // Validate that the response contains an array
    if (!Array.isArray(postsData)) {
      console.error("Invalid API response: Expected an array.");
      return [];
    }

    const postArray: BlogPost[] = postsData.map((post) => {
      // Extract image from content
      const imgRegex = /<img[^>]+src="([^">]+)"/;
      const imgMatch = post.content.rendered?.match(imgRegex);
      const imageUrl = imgMatch ? imgMatch[1] : fallbackImage;

      return {
        id: post.id,
        title: he.decode(post.title.rendered || "Untitled"), // Decode and handle missing titles
        image: imageUrl,
        content: he.decode(post.content.rendered || ""), // Decode and handle missing content
        createdAt: new Date(post.date || Date.now()), // Handle missing dates
        slug: post.slug || "untitled", // Fallback slug
      };
    });

    return postArray;
  } catch (error) {
    console.error("Error fetching blog posts:", error.message);
    console.log('Fetching blog posts from URL:', postsUrl);
    return [];
  }
};

*/

/*
'use server'
import axios from 'axios';
import he from 'he';

interface BlogPost {
  id: string;
  title: string;
  image: string;
  content: string;
  createdAt: Date;
  slug: string;
}

const fetchBlogPosts = async (url: string): Promise<any> => {
  const retries = 3;
  let lastError: any = null;  // Explicitly type as 'any'

  for (let i = 0; i < retries; i++) {
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error: any) {  // Typing error as 'any'
      console.error(`Error fetching blog posts: ${error.message}`);
      lastError = error;
      if (i < retries - 1) {
        console.log(`Retrying fetch... (${i + 1})`);
      }
    }
  }

  console.error("Failed to fetch blog posts after multiple retries");
  throw new Error(`Failed to fetch blog posts after ${retries} retries: ${lastError?.message}`);
};

export const onGetBlogPosts = async (): Promise<BlogPost[]> => {
  const postsUrl = process.env.CLOUDWAYS_POSTS_URL || "";
  const fallbackImage = "/uploads/default-image.jpg"; // Default fallback image

  if (!postsUrl) {
    console.warn("CLOUDWAYS_POSTS_URL is not defined.");
    return [];
  }

  try {
    const postsData = await fetchBlogPosts(postsUrl);

    if (!Array.isArray(postsData)) {
      console.error("Invalid API response: Expected an array.");
      return [];
    }

    const postArray: BlogPost[] = postsData.map((post) => {
      const imgRegex = /<img[^>]+src="([^">]+)"/;
      const imgMatch = post.content.rendered?.match(imgRegex);
      const imageUrl = imgMatch ? imgMatch[1] : fallbackImage;

      return {
        id: post.id,
        title: he.decode(post.title.rendered || "Untitled"),
        image: imageUrl,
        content: he.decode(post.content.rendered || ""),
        createdAt: new Date(post.date || Date.now()),
        slug: post.slug || "untitled",
      };
    });

    return postArray;
  } catch (error: any) {  // Typing error as 'any'
    console.error("Error fetching blog posts:", error.message);
    return [];
  }
};
*/


"use server";
import axios from "axios";
import he from "he";

interface BlogPost {
  id: string;
  title: string;
  image: string;
  content: string;
  createdAt: Date;
  slug: string;
}

const fetchBlogPosts = async (url: string): Promise<any> => {
  const retries = 3;
  let lastError: any = null;

  for (let i = 0; i < retries; i++) {
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error: any) {
      console.error(`Error fetching blog posts: ${error.message}`);
      lastError = error;
      if (i < retries - 1) {
        console.log(`Retrying fetch... (${i + 1})`);
      }
    }
  }

  console.error("Failed to fetch blog posts after multiple retries");
  throw new Error(
    `Failed to fetch blog posts after ${retries} retries: ${lastError?.message}`
  );
};

/**
 * If `slug` is passed, returns a single blog post (or null if not found).
 * If no slug is passed, returns the entire array of BlogPost.
 */
export const onGetBlogPosts = async (slug?: string): Promise<BlogPost | BlogPost[] | null> => {
  const postsUrl = process.env.CLOUDWAYS_POSTS_URL || "";
  const fallbackImage = "/uploads/default-image.jpg"; // Default fallback image

  if (!postsUrl) {
    console.warn("CLOUDWAYS_POSTS_URL is not defined.");
    return slug ? null : []; 
  }

  try {
    const postsData = await fetchBlogPosts(postsUrl);

    if (!Array.isArray(postsData)) {
      console.error("Invalid API response: Expected an array.");
      return slug ? null : [];
    }

    // Map the raw data into our BlogPost type
    const postArray: BlogPost[] = postsData.map((post) => {
      const imgRegex = /<img[^>]+src="([^">]+)"/;
      const imgMatch = post.content.rendered?.match(imgRegex);
      const imageUrl = imgMatch ? imgMatch[1] : fallbackImage;

      return {
        id: String(post.id),
        title: he.decode(post.title.rendered || "Untitled"),
        image: imageUrl,
        content: he.decode(post.content.rendered || ""),
        createdAt: new Date(post.date || Date.now()),
        slug: post.slug || "untitled",
      };
    });

    // If a slug was provided, return just that one post (or null if not found)
    if (slug) {
      const singlePost = postArray.find((p) => p.slug === slug);
      return singlePost ?? null;
    }

    // Otherwise, return the full array
    return postArray;
  } catch (error: any) {
    console.error("Error fetching blog posts:", error.message);
    return slug ? null : [];
  }
};
