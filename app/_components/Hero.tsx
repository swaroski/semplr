

"use client";

import React, { useState, useEffect } from "react";
import Lookup from "../_data/Lookup";
import { Button } from "../../components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { onGetBlogPosts } from "../actions/landing";
import { Cover } from "../../components/ui/cover";
//import Slider, { Settings } from "react-slick";

import type { Settings } from "react-slick";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import parse, { domToReact } from "html-react-parser";




// Custom arrow components (only pass the needed props)
function PrevArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <button
      className={`absolute left-2 top-1/2 -translate-y-1/2 bg-gray-700 text-white rounded-full p-2 z-10 shadow-md hover:bg-gray-600 ${className ?? ""}`}
      style={{ ...style }}
      onClick={onClick}
      aria-label="Previous Slide"
    >
      ❮
    </button>
  );
}

function NextArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <button
      className={`absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700 text-white rounded-full p-2 z-10 shadow-md hover:bg-gray-600 ${className ?? ""}`}
      style={{ ...style }}
      onClick={onClick}
      aria-label="Next Slide"
    >
      ❯
    </button>
  );
}

function Hero() {
  const [logoTitle, setLogoTitle] = useState("");
  const [posts, setPosts] = useState<
    {
      id: string;
      title: string;
      image: string;
      content: string;
      createdAt: Date;
      slug: string;
    }[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const fetchedPosts = await onGetBlogPosts();
        setPosts(Array.isArray(fetchedPosts) ? fetchedPosts : []);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const generateBlogLink = (slug: string) => `/blog/${slug}`;

   // Single sliderSettings definition
   const sliderSettings: Settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <main className="flex flex-col items-center mt-24 gap-5 pb-32">
      {/* Hero Section */}
      <header className="w-full text-center">
        <h1 className="text-primary text-4xl md:text-4xl lg:text-5xl font-bold">
          {Lookup.HeroHeading}
        </h1>
        <h2 className="mt-6 text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 dark:from-neutral-800 dark:via-white dark:to-white">
          {Lookup.HeroSubheading} at <Cover>warp speed</Cover>
        </h2>
        <p className="mt-4 text-lg text-gray-500">{Lookup.HeroDesc}</p>
        <div className="flex gap-6 w-full max-w-2xl mt-10 mx-auto">
          <input
            placeholder={Lookup.InputTitlePlaceholder}
            className="p-3 border rounded-md w-full shadow-xl"
            onChange={(event) => setLogoTitle(event?.target.value)}
          />
          <Link href={`/create?title=${logoTitle}`}>
            <Button className="w-full p-6 shadow-2xl">Get Started</Button>
          </Link>
        </div>
        <p className="text-lg text-gray-600 font-normal mt-12 text-center -ml-36">
          {Lookup.NoCCMessage}
        </p>
      </header>

      {/* Landing Image */}
      <figure className="relative w-full max-w-[1400px] mx-auto">
  <Image
    src="/landing.png"
    alt="Semplr landing page image"
    layout="responsive"
    width={1400}
    height={400}
    style={{ objectFit: "contain" }}
    className="rounded-lg"
  />
</figure>


      {/* Latest Insights Section */}
      <section className="mt-8 text-center">
        <h2 className="text-3xl font-semibold">Latest Insights</h2>
        <p className="mt-4 text-lg text-gray-500">
          Discover the latest trends and expert opinions on generating logos.
        </p>
      </section>

      {/* Blog Posts Slider */}
<section className="mt-10 w-full px-4">
  {loading ? (
    <p className="text-center text-lg">Loading posts...</p>
  ) : posts.length > 0 ? (
    <div className="relative overflow-visible">
      <div className="w-full">
        <Slider {...sliderSettings}>
          {posts.map((post) => (
            // Each slide needs to be a direct child of Slider
            <div key={post.id}>
              <div className="p-4">
                <Link href={generateBlogLink(post.slug)}>
                  <div className="flex flex-col gap-3 rounded-xl overflow-hidden bg-white shadow-md h-full">
                    <figure className="relative w-full h-48">
                      <Image
                        src={post.image}
                        alt={`Image for blog post ${post.title}`}
                        layout="fill"
                        className="object-cover rounded-t-xl"
                      />
                    </figure>
                    <div className="p-4">
                      <p className="text-gray-500 text-sm">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                      <h3 className="text-lg font-semibold">{post.title}</h3>
                      <div className="text-sm text-gray-700 mt-2">
                        {parse(
                          post.content.slice(0, 100).replace(/<\/?h[1-6]>/gi, ""),
                          {
                            replace: (domNode) => {
                              if (
                                domNode.type === "tag" && 
                                domNode.name === "a"
                              ) {
                                return (
                                  <span>
                                    {domToReact(domNode.children as any)}
                                  </span>
                                );
                              }
                              return undefined; 
                            },
                          }
                        )}
                        ...
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  ) : (
    <p className="text-center text-lg">No blog posts available.</p>
  )}
</section>

      {/* Additional Content for SEO (Below Latest Insights) */}
<section className="w-full mt-16">
  <div className="max-w-screen-2xl mx-auto">
    
    {/* Centered Intro Section */}
    <div className="max-w-screen-lg mx-auto text-center bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 shadow-lg rounded-lg py-12 px-8">
      <h3 className="text-3xl font-extrabold text-gray-900 mb-6">
        Elevate Your Brand with Semplr
      </h3>
      <p className="text-md text-gray-800 leading-relaxed max-w-3xl mx-auto text-left">
        At <span className="font-semibold">Semplr</span>, our mission is to simplify the logo creation process while 
        unleashing the power of AI. With our easy-to-use interface, you can craft a professional logo that perfectly captures 
        your brand’s values and vision—whether you’re an aspiring entrepreneur, an established
        business, or a creative professional. Our advanced models, including generative AI and large language models (LLMs), 
        work together to give you fast, high-quality results that stand out in today’s competitive
        market. 
      </p>
      <p className="text-md text-gray-800 leading-relaxed mt-4 max-w-3xl mx-auto text-left">
      By combining automated design generation with intuitive customization
      steps, Semplr makes it possible for anyone to create a standout brand
      identity. Simply describe your business, pick your color palette, and
      choose a style that resonates with your personality. Our AI does the
      heavy lifting, delivering multiple concepts for you to refine until
      you find the perfect fit
      </p>
      <p className="text-md text-gray-800 leading-relaxed mt-4 max-w-3xl mx-auto text-left">
      Whether you prefer a minimalistic approach, a playful vibe, or something bold and modern, our AI engine adapts 
      to your preferences—ensuring your new logo stays true to your unique message. For those who need results
      even faster, our optional fast model plan provides an ultra-quick generation service, letting you explore numerous designs in a fraction
      of the time.
      </p>
      <p className="text-md text-gray-800 leading-relaxed mt-4 max-w-3xl mx-auto text-left">
      Ready to make a lasting impression? Trust Semplr to guide you from idea
      to execution, helping you stand out in a crowded digital world. From
      the first sketch to the final product, your vision is just a few clicks
      away.
      </p>
    </div>

    

    {/* Step 1: Enter Logo Name */}
    <div className="flex flex-col md:flex-row items-center mb-16">
      <div className="md:w-1/2 p-40">
        <h4 className="text-3xl font-semibold text-gray-900 mb-4">
          01. Enter Your Logo Name
        </h4>
        <p className="text-lg text-gray-700">
          Start by typing the exact text you want displayed in your logo.
          This could be your company name, product name, or any wordmark.
        </p>
      </div>
      <div className="md:w-1/2 p-9">
        <Image src="/enter_logo.png" alt="Enter Logo Name" width={600} height={400} className="rounded-lg shadow-lg"/>
      </div>
    </div>

    {/* Step 2: Provide Business/App/Website Name */}
    <div className="flex flex-col md:flex-row-reverse items-center mb-16">
      <div className="md:w-1/2 p-9">
        <h4 className="text-3xl font-semibold text-gray-900 mb-4">
          02. Provide Your Business Name
        </h4>
        <p className="text-lg text-gray-700">
          Give the AI some context about your brand by entering the full 
          name of your business, app, or website.
        </p>
      </div>
      <div className="md:w-1/2 p-9">
        <Image src="/logo_title.png" alt="Provide Business Name" width={600} height={400} className="rounded-lg shadow-lg"/>
      </div>
    </div>

    {/* Step 3: Describe Your Business Vision */}
    <div className="flex flex-col md:flex-row items-center mb-16">
      <div className="md:w-1/2 p-9">
        <h4 className="text-3xl font-semibold text-gray-900 mb-4">
          03. Describe Your Business Vision
        </h4>
        <p className="text-lg text-gray-700">
          Share your ideas, themes, or inspiration to guide the AI in crafting 
          a logo that resonates with your mission.
        </p>
      </div>
      <div className="md:w-1/2 p-9">
        <Image src="/business_vision.png" alt="Describe Business Vision" width={600} height={400} className="rounded-lg shadow-lg"/>
      </div>
    </div>

    {/* Step 4: Pick Your Color Palette */}
    <div className="flex flex-col md:flex-row-reverse items-center mb-16">
      <div className="md:w-1/2 p-9">
        <h4 className="text-3xl font-semibold text-gray-900 mb-4">
          04. Pick Your Color Palette
        </h4>
        <p className="text-lg text-gray-700">
          Choose colors that align with your brand’s personality and values.
        </p>
      </div>
      <div className="md:w-1/2 p-9">
        <Image src="/color_palette.png" alt="Pick Your Color Palette" width={600} height={400} className="rounded-lg shadow-lg"/>
      </div>
    </div>

    {/* Step 5: Choose Logo Style */}
    <div className="flex flex-col md:flex-row items-center mb-16">
      <div className="md:w-1/2 p-9">
        <h4 className="text-3xl font-semibold text-gray-900 mb-4">
          05. Choose Your Logo Style
        </h4>
        <p className="text-lg text-gray-700">
          Decide whether you want a text-only, icon-based, or combination-style logo.
        </p>
      </div>
      <div className="md:w-1/2 p-9">
        <Image src="/logo_style.png" alt="Choose Logo Style" width={600} height={400} className="rounded-lg shadow-lg"/>
      </div>
    </div>

    {/* Step 6: Select Your Design Idea */}
    <div className="flex flex-col md:flex-row-reverse items-center mb-16">
      <div className="md:w-1/2 p-9">
        <h4 className="text-3xl font-semibold text-gray-900 mb-4">
          06. Select Your Design Idea
        </h4>
        <p className="text-lg text-gray-700">
          Choose from AI-generated logo concepts that reflect your style and tone.
        </p>
      </div>
      <div className="md:w-1/2 p-9">
        <Image src="/design_idea.png" alt="Select Your Design Idea" width={600} height={400} className="rounded-lg shadow-lg"/>
      </div>
    </div>

    {/* Step 7: Select An AI Model Plan */}
    <div className="flex flex-col md:flex-row items-center mb-16">
      <div className="md:w-1/2 p-9">
        <h4 className="text-3xl font-semibold text-gray-900 mb-4">
          07. Select AI Model Plan
        </h4>
        <p className="text-lg text-gray-700">
          Choose between the Free model (longer waits, unlimited tries) or the 
          Fast model (quicker results with 5 free credits).
        </p>
      </div>
      <div className="md:w-1/2 p-9">
        <Image src="/select_model.png" alt="Select AI Model Plan" width={600} height={400} className="rounded-lg shadow-lg"/>
      </div>
    </div>
  </div>
</section>


    </main>
  );
}

export default Hero;