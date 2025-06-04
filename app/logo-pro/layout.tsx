"use client"

import { Navbar } from "../../components/layout/navbar";
import { SidebarLeft, SidebarRight } from "../../components/layout/sidebar";
import { IconProvider } from "../../components/logo-editor/icon-context";
import { BackgroundProvider } from "../../components/logo-editor/background-context";
import { HistoryProvider } from "../../components/logo-editor/history-context";

interface LayoutProps {
  children: React.ReactNode
}

// Define default icon state with a name property
const defaultIconState = {
  name: "default-icon", // Assign a default name for the icon
  size: 128,
  rotation: 0,
  strokeWidth: 2,
  fillColor: "#000000",
  opacity: 1,
};

// Assuming BackgroundProperties is defined like this
interface BackgroundProperties {
  borderRadius: number;
  shadowSize: "none" | "sm" | "md" | "lg" | "xl" | "2xl"; // valid values for shadowSize
  gradientType: "none" | "linear" | "radial";
  gradientAngle: number;
  gradientStartColor: string;
  gradientEndColor: string;
  backgroundColor: string;
  imageUrl: string;  // URL for background image
  imageOpacity: number; // Opacity of the background image
  imageSize: "cover" | "contain" | "100%" | "auto"; // Define how the background image should behave
}

// Correctly structured defaultBackgroundState
const defaultBackgroundState: BackgroundProperties = {
  borderRadius: 8,
  shadowSize: "none", // Valid shadow size
  gradientType: "none", // Or "linear" or "radial"
  gradientAngle: 45,
  gradientStartColor: "#ffffff",
  gradientEndColor: "#000000",
  backgroundColor: "#ffffff", // Default background color
  imageUrl: "", // URL for the background image (empty string if no image is set)
  imageOpacity: 1, // Fully opaque
  imageSize: "cover", // Background image should cover the entire area
};

export default function LogoProLayout({ children }: LayoutProps) {
  return (
    <HistoryProvider
      initialState={{
        icon: defaultIconState,
        background: defaultBackgroundState,
      }}
    >
      <IconProvider>
        <BackgroundProvider>
          <div className="relative min-h-screen">
            <Navbar />
            <div className="flex ">
              <SidebarLeft />
              
              <main className="flex-1 pl-64 pr-72 pt-12"> {/* Added padding top */}
                <div className="container py-6">
                  {children}
                </div>
              </main>

              <SidebarRight />
            </div>
          </div>
        </BackgroundProvider>
      </IconProvider>
    </HistoryProvider>
  )
}
