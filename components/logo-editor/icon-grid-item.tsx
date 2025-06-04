/*
"use client";

import { Button } from "../ui/button";
import { cn } from "../../lib/utils";
import { LucideIcon } from "lucide-react";

export interface IconGridItemProps {
  name: string;
  selected: boolean;
  onClick: () => void;
  icon?: LucideIcon; // Optional icon (Lucide icon component)
  url?: string; // URL for uploaded images
}

export function IconGridItem({
  name,
  selected,
  onClick,
  icon: Icon,
  url, // If URL exists, we render the image
}: IconGridItemProps) {
  return (
    <Button
      variant="ghost"
      className={cn(
        "aspect-square w-full flex items-center justify-center",
        selected && "bg-primary/10 text-primary border-2 border-primary"
      )}
      onClick={onClick}
    >
      {url ? (
        <img src={url} alt={name} className="w-full h-full object-contain" /> // Render image if URL exists
      ) : (
        Icon ? (
          <Icon className="h-full w-full" /> // Render Lucide icon if URL doesn't exist
        ) : (
          <div className="text-gray-400">No Icon</div> // Fallback if neither icon nor image is available
        )
      )}
    </Button>
  );
}
*/ 


"use client";

import { Button } from "../ui/button";
import { cn } from "../../lib/utils";
import { LucideIcon } from "lucide-react";

export interface IconGridItemProps {
  name: string;
  selected: boolean;
  onClick: () => void;
  icon?: LucideIcon; // Optional icon (Lucide icon component)
  url?: string; // URL for uploaded images
}

export function IconGridItem({
  name,
  selected,
  onClick,
  icon: Icon,
  url, // If URL exists, we render the image
}: IconGridItemProps) {
  //console.log("Rendering item:", name, "with URL:", url); // Log URL for debugging

  return (
    <Button
  variant="ghost"
  className={cn(
    "aspect-square w-full flex items-center justify-center",
    selected && "bg-primary/10 text-primary border-2 border-primary"
  )}
  onClick={onClick}
>
  {url ? (
    <img
      src={url}
      alt={name}
      className="h-full w-full object-contain"
      onError={() => console.log("Image failed to load")}
    />
  ) : Icon ? (
    <Icon className="h-full w-1 border-spacing-9" />
  ) : (
    <div className="text-gray-400">No Icon</div>
  )}
</Button>
  );
}
