// app/blog/[slug]/page.tsx
import { ReactElement } from "react";
import { Metadata } from "next";
import sanitizeHtml from "sanitize-html";

export const dynamic = "force-dynamic";

interface WPPost {
  id: number;
  slug: string;
  title?: { rendered?: string } | string;
  content?: { rendered?: string } | string;
  date: string;
}

// ───────────────────────────────────────────────────────────
// Helpers
async function fetchPost(slug: string): Promise<WPPost | null> {
  const res = await fetch(
    `https://semplr-fzrm.wp1.sh/wp-json/wp/v2/testposts?slug=${slug}`,
    { cache: "no-store" }
  );
  if (!res.ok) return null;

  const data = (await res.json()) as WPPost[];
  return Array.isArray(data) && data.length ? data[0] : null;
}

type Props = { params: Promise<{ slug: string }> };

// ───────────────────────────────────────────────────────────
// Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const post = await fetchPost(slug);
  const titleText =
    (typeof post?.title === "object" ? post.title?.rendered : post?.title) ||
    "No Title";

  const description =
    "Read our blog post about logo design and branding. Learn why designing a good logo is essential for your brand's success.";

  return {
    title: `${titleText} | My Blog`,
    description,
    openGraph: {
      title: `${titleText} | My Blog`,
      description,
      url: `https://www.semplr.com/blog/${slug}`,
      type: "article",
      siteName: "My Blog",
    },
    twitter: {
      card: "summary_large_image",
      title: `${titleText} | My Blog`,
      description,
    },
    alternates: {
      canonical: `https://www.semplr.com/blog/${slug}`,
    },
  };
}

// ───────────────────────────────────────────────────────────
// Page
export default async function SinglePostPage({
  params,
}: Props): Promise<ReactElement> {
  const { slug } = await params;

  const post = await fetchPost(slug);
  if (!post) return <h1>Post not found!</h1>;

  const titleHTML =
    (typeof post.title === "object" ? post.title?.rendered : post.title) ||
    "No Title";

  const contentHTML =
    (typeof post.content === "object"
      ? post.content?.rendered
      : post.content) || "No Content";

  // Strip nested <a> tags
  const cleanedContent = sanitizeHtml(contentHTML, {
    allowedTags: sanitizeHtml.defaults.allowedTags,
    allowedAttributes: sanitizeHtml.defaults.allowedAttributes,
    exclusiveFilter: (frame) => {
      let current = frame as any;
      while ((current = current.parent)) {
        if (current.tag === "a" && (frame as any).tag === "a") return true;
      }
      return false;
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: titleHTML,
            datePublished: post.date,
            author: { "@type": "Person", name: "Author Name" },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://www.semplr.com/blog/${post.slug}`,
            },
            description:
              "Read our blog post about logo design and branding. Learn why designing a good logo is essential for your brand's success.",
          }),
        }}
      />
      <main style={{ padding: "2rem" }}>
        <article>
          <header>
            <p>{new Date(post.date).toLocaleDateString()}</p>
            <h1 dangerouslySetInnerHTML={{ __html: titleHTML }} />
          </header>
          <section dangerouslySetInnerHTML={{ __html: cleanedContent }} />
        </article>
      </main>
    </>
  );
}
