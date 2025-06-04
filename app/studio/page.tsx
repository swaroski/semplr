// /app/studio/page.tsx
"use client";
import Link from "next/link";

export default function StudioHome() {
  const tools = [
    {
      name: "Sticker Generator",
      href: "/studio/stickers",
      desc: "Turn faces into playful sticker art.",
    },
    {
      name: "Faceshots",
      href: "/studio/portrait",
      desc: "Generate professional AI headshots.",
    },
    // 🚀 Add more tools here easily
  ];

  return (
    <main className="max-w-4xl mx-auto mt-20 px-6 pb-32">
      <h1 className="text-4xl font-bold mb-10 text-center text-primary">
        🎨 AI Studio
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map((tool) => (
          <Link
            key={tool.name}
            href={tool.href}
            className="border rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-primary transition duration-300 group"
          >
            <h2 className="text-2xl font-semibold group-hover:text-primary">
              {tool.name}
            </h2>
            <p className="mt-2 text-gray-600">{tool.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
