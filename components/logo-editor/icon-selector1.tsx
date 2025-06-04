"use client";
import * as React from "react";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { LucideIcon } from "lucide-react";
import { AiIconModal } from "./ai-icon-modal";
import { IconGridItem } from "./icon-grid-item";
import { useIcon } from "../logo-editor/icon-context"; // Assuming this is where the context is defined
import { IconData } from "../logo-editor/icon-context"; // Adjust the import path if needed

import {
  Activity,
  AlertCircle,
  Archive,
  BarChart,
  Bell,
  Bookmark,
  Calendar,
  Camera,
  Check,
  ChevronRight,
  Circle,
  Clock,
  Cloud,
  Code,
  Copy,
  CreditCard,
  Download,
  Edit,
  Eye,
  File,
  FileText,
  Filter,
  Flag,
  Folder,
  FolderOpen,
  Gift,
  Globe,
  Heart,
  Home,
  Image,
  Inbox,
  Info,
  Link,
  List,
  Lock,
  Mail,
  Map,
  MessageCircle,
  Moon,
  Music,
  Package,
  Phone,
  PieChart,
  Play,
  Plus,
  Power,
  Printer,
  Radio,
  RefreshCw,
  Save,
  Search,
  Send,
  Settings,
  Share,
  ShoppingBag,
  ShoppingCart,
  Smile,
  Star,
  Sun,
  Tag,
  Terminal,
  ThumbsUp,
  Trash,
  Trophy,
  Upload,
  User,
  Video,
  Volume2,
  Wallet,
  Zap,
} from "lucide-react";

// Assuming that `useIcon` is where the uploaded icons are being managed
export const ICONS = {
  Activity,
  AlertCircle,
  Archive,
  BarChart,
  Bell,
  Bookmark,
  Calendar,
  Camera,
  Check,
  ChevronRight,
  Circle,
  Clock,
  Cloud,
  Code,
  Copy,
  CreditCard,
  Download,
  Edit,
  Eye,
  File,
  FileText,
  Filter,
  Flag,
  Folder,
  FolderOpen,
  Gift,
  Globe,
  Heart,
  Home,
  Image,
  Inbox,
  Info,
  Link,
  List,
  Lock,
  Mail,
  Map,
  MessageCircle,
  Moon,
  Music,
  Package,
  Phone,
  PieChart,
  Play,
  Plus,
  Power,
  Printer,
  Radio,
  RefreshCw,
  Save,
  Search,
  Send,
  Settings,
  Share,
  ShoppingBag,
  ShoppingCart,
  Smile,
  Star,
  Sun,
  Tag,
  Terminal,
  ThumbsUp,
  Trash,
  Trophy,
  Upload,
  User,
  Video,
  Volume2,
  Wallet,
  Zap,
};

interface IconSelectorProps {
  selectedIcon?: IconData | null;
  onSelectIcon?: (icon: IconData) => void;
}

export function IconSelector({
  onSelectIcon = () => {},
  selectedIcon,
}: IconSelectorProps) {
  const { icons: uploadedIcons } = useIcon(); // Assuming uploaded icons are provided by context
  const iconEntries = Object.entries(ICONS);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4">
        <h2 className="text-lg font-semibold">Icons</h2>
        <AiIconModal onSelectIcon={onSelectIcon} />
      </div>
      <ScrollArea className="flex-1">
        <div className="grid grid-cols-3 gap-2 p-2">
          {iconEntries.map(([name, Icon]) => (
            <IconGridItem
              key={name}
              icon={Icon}
              name={name}
              selected={selectedIcon?.name === name}
              onClick={() => onSelectIcon({ name, icon: Icon, url: undefined })}
            />
          ))}
          {/* Render uploaded images as selectable icons */}
          {uploadedIcons.map((uploaded) => (
            <IconGridItem
              key={`uploaded-${uploaded.url}`}
              name={uploaded.name}
              icon={undefined} // No icon, just display the image
              url={uploaded.url}
              selected={selectedIcon?.url === uploaded.url}
              onClick={() => onSelectIcon({ name: uploaded.name, icon: undefined, url: uploaded.url })}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
