
//pages/blog/[slug].tsx
"use client";

import { useSearchParams } from "next/navigation"; // Correct import for getting query params in Next.js 13+
import { useState, useEffect } from "react";
import axios from "axios";
import parse from "html-react-parser";
import Image from "next/image";

const BlogPost = () => {
  const searchParams = useSearchParams();
  const slug = searchParams?.get("slug"); // Get the slug from the query parameters
  const [post, setPost] = useState<{
    id: string;
    title: string;
    content: string;
    image: string;
    createdAt: Date;
  } | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return; // Wait for slug to be available

      try {
        const postsUrl = process.env.CLOUDWAYS_POSTS_URL || "";
        const response = await axios.get(postsUrl);
        console.log("API Response:", response.data); 
        
        // Ensure response.data is an array
        const foundPost = Array.isArray(response.data)
          ? response.data.find((p: any) => p.slug === slug)
          : null;

        if (foundPost) {
          setPost({
            id: foundPost.id,
            title: foundPost.title.rendered,
            content: foundPost.content.rendered,
            image: foundPost.featured_media
              ? `${process.env.CLOUDWAYS_FEATURED_IMAGES_URL}/${foundPost.featured_media}`
              : "/default-image.jpg", // Default image fallback
            createdAt: new Date(foundPost.date),
          });
        } else {
          console.error("Post not found");
        }
      } catch (error) {
        console.error("Error fetching blog post:", error);
      }
    };

    fetchPost();
  }, [slug]);

  if (!post) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto py-10 px-5">
      <h1 className="text-4xl font-bold mb-5">{post.title}</h1>
      <div className="mb-5 text-gray-500">
        {new Date(post.createdAt).toLocaleDateString()}
      </div>
      {post.image && (
        <div className="relative w-full aspect-video mb-5">
          <Image
            src={post.image}
            alt={`Image for ${post.title}`}
            fill
            style={{ objectFit: "cover" }}
            className="rounded-lg shadow-lg"
            />
        </div>
      )}
      <div className="prose dark:prose-dark">{parse(post.content)}</div>
    </div>
  );
};

export default BlogPost;


