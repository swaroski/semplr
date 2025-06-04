"use client"; 
import { createContext, useContext, useState, useCallback } from "react";

export interface IconData {
  name: string;  // Icon name (could be the name of the icon or a default name for images)
  url?: string;   // URL for uploaded icons/images
  isUploaded?: boolean; // Flag for uploaded images
  icon?: React.ElementType;  // For Lucide icons
}

export interface IconProperties {
  size: number;
  rotation: number;
  strokeWidth: number;
  fillColor: string;
  opacity: number;
}

const defaultProperties: IconProperties = {
  size: 128,
  rotation: 0,
  strokeWidth: 2,
  fillColor: "#000000",
  opacity: 1,
};

interface IconContextType {
  properties: IconProperties;
  setProperties: (properties: Partial<IconProperties>) => void;
  selectedIcon: IconData | null;
  setSelectedIcon: (icon: IconData | null) => void;
  icons: IconData[]; // Icon data array
  setIcons: (icons: IconData[]) => void; // Setter function for icons
}

const IconContext = createContext<IconContextType | null>(null);

export function IconProvider({ children }: { children: React.ReactNode }) {
  const [properties, setPropertiesState] = useState<IconProperties>(defaultProperties);
  const [selectedIcon, setSelectedIconState] = useState<IconData | null>(null);
  const [icons, setIconsState] = useState<IconData[]>([]); // Initialize icons state

  const setProperties = useCallback((newProperties: Partial<IconProperties>) => {
    setPropertiesState((prev) => ({ ...prev, ...newProperties }));
  }, []);

  // Set the selected icon or image, ensuring the name property is always set
  const setSelectedIcon = useCallback((icon: IconData | null) => {
    // If it's an uploaded image, generate a default name
    if (icon && !icon.name) {
      icon.name = icon.isUploaded ? `image-${Math.random().toString(36).substr(2, 9)}` : "default-icon";
    }
    setSelectedIconState(icon);
  }, []);

  const setIcons = useCallback((newIcons: IconData[]) => {
    setIconsState(newIcons);
  }, []);

  return (
    <IconContext.Provider
      value={{
        properties,
        setProperties,
        selectedIcon,
        setSelectedIcon,
        icons,
        setIcons,
      }}
    >
      {children}
    </IconContext.Provider>
  );
}

export function useIcon() {
  const context = useContext(IconContext);
  if (!context) {
    throw new Error("useIcon must be used within an IconProvider");
  }
  return context;
}
