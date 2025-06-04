/*
"use client";

import * as React from "react";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { cn } from "../../lib/utils";
import { AiIconModal } from "./ai-icon-modal";
import { IconGridItem } from "./icon-grid-item";
import { useIcon } from "./icon-context"; // Adjust the import path if needed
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

// Icons map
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

export interface IconData {
  name: string;
  icon?: React.ElementType;  // Icon component (for built-in icons like lucide-react)
  url?: string;  // URL for uploaded icons/images
}

// Props for IconSelector
interface IconSelectorProps {
  selectedIcon?: IconData | null;
  onSelectIcon?: (icon: IconData) => void;
}

export function IconSelector({
  onSelectIcon = () => {},
  selectedIcon,
}: IconSelectorProps) {
  const { icons: uploadedIcons } = useIcon();

  // Combine built-in and uploaded icons into a single array
  const combinedIcons = [
    ...Object.entries(ICONS).map(([name, Icon]) => ({
      name,
      icon: Icon,  // The icon here is a React component (e.g., `LucideIcon`)
      isUploaded: false as const,
      url: undefined,
    })),
    ...uploadedIcons.map((uploaded) => ({
      name: uploaded.name,
      url: uploaded.url,  // The URL for uploaded images
      isUploaded: true as const,
      icon: undefined,
    })),
  ];

  // Track the selected image (for uploaded images)
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4">
        <h2 className="text-lg font-semibold">Icons</h2>
        <AiIconModal
          onSelectIcon={(iconName) => {
            console.log(`AI Icon Modal selected: ${iconName}`);
          }}
        />
      </div>

      <ScrollArea className="flex-1">
        <div className="grid grid-cols-3 gap-2 p-2">
          {combinedIcons.map((item, idx) => {
            const uniqueKey = item.isUploaded
              ? item.url
                ? `uploaded-${item.url}`
                : `uploaded-${item.name}-${idx}`
              : `builtin-${item.name}`;

            const isSelected = selectedIcon?.name === item.name;

            return (
              <div
                key={uniqueKey}
                onClick={() => {
                  console.log(`Icon clicked: ${item.name}`);
                  if (item.isUploaded && item.url) {
                    setSelectedImage(item.url);  // Set the image URL when clicked
                  }
                  onSelectIcon(item);
                }}
              >
                <IconGridItem
                  name={item.name}
                  selected={isSelected}
                  icon={item.icon}  // Passing the icon if it's a built-in icon
                  url={item.url}  // Passing the URL for uploaded images
                  onClick={() => onSelectIcon(item)}  // Pass onClick for icon selection
                />
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/ Render the selected image in the canvas area /}
      
      {selectedImage && (
        <div className="mt-4 text-center">
          <img
            src={selectedImage}
            alt="Selected Icon"
            className="max-w-full h-auto"
            style={{
              display: "block",  // Ensure it's displayed as a block
              margin: "0 auto",  // Center the image
            }}
          />
        </div>
      )}
    </div>
  );
}

*/ 


"use client";

import * as React from "react";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { cn } from "../../lib/utils";
import { AiIconModal } from "./ai-icon-modal";
import { IconGridItem } from "./icon-grid-item";
import { useIcon } from "./icon-context"; // Adjust the import path if needed
import {
  AArrowDown, AArrowUp, Folder, FolderOpen, File, Video, Music, Home, Lock, Volume2, Share,
  Info, Heart, ShoppingBag, User, AlertCircle, Bell, Image, Send, ALargeSmall, Calendar, Inbox,
  Mail, Accessibility, ShoppingCart, MessageCircle, Package, Activity, Star, RefreshCw, Search,
  AirVent, Airplay, AlarmClockCheck, AlarmClockMinus, AlarmClockOff, AlarmClockPlus, AlarmClock,
  AlarmSmoke, Album, AlignCenterHorizontal, AlignCenterVertical, AlignCenter, AlignEndHorizontal,
  AlignEndVertical, AlignHorizontalDistributeCenter, AlignHorizontalDistributeEnd,
  AlignHorizontalDistributeStart, AlignHorizontalJustifyCenter, AlignHorizontalJustifyEnd,
  AlignHorizontalJustifyStart, AlignHorizontalSpaceAround, AlignHorizontalSpaceBetween,
  AlignJustify, AlignLeft, AlignRight, AlignStartHorizontal, AlignStartVertical,
  AlignVerticalDistributeCenter, AlignVerticalDistributeEnd, AlignVerticalDistributeStart,
  AlignVerticalJustifyCenter, AlignVerticalJustifyEnd, AlignVerticalJustifyStart,
  AlignVerticalSpaceAround, AlignVerticalSpaceBetween, Ambulance, Ampersand, Ampersands, Amphora,
  Anchor, Angry, Annoyed, Antenna, Anvil, Aperture, AppWindowMac, AppWindow, Apple, ArchiveRestore,
  ArchiveX, Archive, Armchair, ArrowBigDownDash, ArrowBigDown, ArrowBigLeftDash, ArrowBigLeft,
  ArrowBigRightDash, ArrowBigRight, ArrowBigUpDash, ArrowBigUp, ArrowDown01, ArrowDown10, ArrowDownAZ,
  ArrowDownFromLine, ArrowDownLeft, ArrowDownNarrowWide, ArrowDownRight, ArrowDownToDot, ArrowDownToLine,
  ArrowDownUp, ArrowDownWideNarrow, ArrowDownZA, ArrowDown, ArrowLeftFromLine, ArrowLeftRight,
  ArrowLeftToLine, ArrowLeft, ArrowRightFromLine, ArrowRightLeft, ArrowRightToLine, ArrowRight,
  ArrowUp01, ArrowUp10, ArrowUpAZ, ArrowUpDown, ArrowUpFromDot, ArrowUpFromLine, ArrowUpLeft,
  ArrowUpNarrowWide, ArrowUpRight, ArrowUpToLine, ArrowUpWideNarrow, ArrowUpZA, ArrowUp, ArrowsUpFromLine,
  Asterisk, AtSign, Atom, AudioLines, AudioWaveform, Award, Axe, Axis3D, Baby, Backpack, BadgeAlert,
  BadgeCent, BadgeCheck, BadgeDollarSign, BadgeEuro, BadgeHelp, BadgeIndianRupee, BadgeInfo,
  BadgeJapaneseYen, BadgeMinus, BadgePercent, BadgePlus, BadgePoundSterling, BadgeRussianRuble,
  BadgeSwissFranc, BadgeX, Badge, BaggageClaim, Ban, Banana, Bandage, Banknote, Barcode, Baseline,
  Bath, BatteryCharging, BatteryFull, BatteryLow, BatteryMedium, BatteryWarning, Battery, Beaker, BeanOff,
  Bean, BedDouble, BedSingle, Bed, Beef, BeerOff, Beer, BellDot, BellElectric, BellMinus, BellOff,
  BellPlus, BellRing,  BetweenHorizontalEnd, BetweenHorizontalStart, BetweenVerticalEnd,
  BetweenVerticalStart, BicepsFlexed, Bike, Binary, Binoculars, Biohazard, Bird, Bitcoin, Blend, Blinds,
  Blocks, BluetoothConnected, BluetoothOff, BluetoothSearching, Bluetooth, Bold, Bolt, Bomb, Bone, BookA,
  BookAudio, BookCheck, BookCopy, BookDashed, BookDown, BookHeadphones, BookHeart, BookImage, BookKey,
  BookLock, BookMarked, BookMinus, BookOpenCheck, BookOpenText, BookOpen, BookPlus, BookText, BookType,
  BookUp2, BookUp, BookUser, BookX, Book, BookmarkCheck, BookmarkMinus, BookmarkPlus, BookmarkX,
  Bookmark, BoomBox, BotMessageSquare, BotOff, Bot, Box, Boxes, Braces, Brackets, BrainCircuit, BrainCog,
  Brain, BrickWall, BriefcaseBusiness, BriefcaseConveyorBelt, BriefcaseMedical, Briefcase, BringToFront,
  Brush, BugOff, BugPlay, Bug, Building2, Building, BusFront, Bus, CableCar, Cable, CakeSlice, Cake,
  Calculator, Calendar1, CalendarArrowDown, CalendarArrowUp, CalendarCheck2, CalendarCheck, CalendarClock,
  CalendarCog, CalendarDays, CalendarFold, CalendarHeart, CalendarMinus2, CalendarMinus, CalendarOff,
  CalendarPlus2, CalendarPlus, CalendarRange, CalendarSearch, CalendarSync, CalendarX2, CalendarX,
   CameraOff, Camera, CandyCane, CandyOff, Candy, Cannabis, CaptionsOff, Captions, CarFront,
  CarTaxiFront, Car, Caravan, Carrot, CaseLower, CaseSensitive, CaseUpper, CassetteTape, Cast, Castle,
  Cat,  ChartArea, ChartBarBig, ChartBarDecreasing, ChartBarIncreasing, ChartBarStacked, ChartBar,
  ChartCandlestick, ChartColumnBig, ChartColumnDecreasing, ChartColumnIncreasing, ChartColumnStacked,
  ChartColumn, ChartGantt, ChartLine, ChartNetwork, ChartNoAxesColumnDecreasing, ChartNoAxesColumnIncreasing,
  ChartNoAxesColumn, ChartNoAxesCombined, ChartNoAxesGantt, ChartPie, ChartScatter, ChartSpline, CheckCheck,
  Check, ChefHat, Cherry, ChevronDown, ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, ChevronUp,
  ChevronsDownUp, ChevronsDown, ChevronsLeftRightEllipsis, ChevronsLeftRight, ChevronsLeft, ChevronsRightLeft,
  ChevronsRight, ChevronsUpDown, ChevronsUp, Chrome, Church, CigaretteOff, Cigarette, CircleAlert, CircleArrowDown,
  CircleArrowLeft, CircleArrowOutDownLeft, CircleArrowOutDownRight, CircleArrowOutUpLeft, CircleArrowOutUpRight,
  CircleArrowRight, CircleArrowUp, CircleCheckBig, CircleCheck, CircleChevronDown, CircleChevronLeft,
  CircleChevronRight, CircleChevronUp, CircleDashed, CircleDivide, CircleDollarSign, CircleDotDashed, CircleDot,
  CircleEllipsis, CircleEqual, CircleFadingArrowUp, CircleFadingPlus, CircleGauge, CircleHelp, CircleMinus,
  CircleOff, CircleParkingOff, CircleParking, CirclePause, CirclePercent, CirclePlay, CirclePlus, CirclePower,
  CircleSlash2, CircleSlash, CircleStop, CircleUserRound, CircleUser, CircleX, Circle, CircuitBoard, Citrus,
  Clapperboard, ClipboardCheck, ClipboardCopy, ClipboardList, ClipboardMinus, ClipboardPaste, ClipboardPenLine,
  ClipboardPen, ClipboardPlus, ClipboardType, ClipboardX, Clipboard, Clock1, Clock10, Clock11, Clock12,
  Clock2, Clock3, Clock4, Clock5, Clock6, Clock7, Clock8, Clock9, ClockAlert, ClockArrowDown, ClockArrowUp, Clock,
  CloudAlert, CloudCog, CloudDownload, CloudDrizzle, CloudFog, CloudHail, CloudLightning, CloudMoonRain,
  CloudMoon, CloudOff, CloudRainWind, CloudRain, CloudSnow, CloudSunRain, CloudSun, CloudUpload, Cloud,
  Cloudy, Clover, Club, CodeXml, Code, Codepen, Codesandbox, Coffee, Cog, Coins, Columns2, Columns3, Columns4,
  Combine, Command, Compass, Component, Computer, ConciergeBell, Cone, Construction, ContactRound, Contact,
  Container, Contrast, Cookie, CookingPot, CopyCheck, CopyMinus, CopyPlus, CopySlash, CopyX, Copy, Copyleft,
  Copyright, CornerDownLeft, CornerDownRight, CornerLeftDown, CornerLeftUp, CornerRightDown, CornerRightUp,
  CornerUpLeft, CornerUpRight, Cpu, CreativeCommons, CreditCard, Croissant, Crop, Cross, Crosshair, Crown,
  Cuboid, CupSoda, Currency, Cylinder, Dam, DatabaseBackup, DatabaseZap, Database, Delete, Dessert, Diameter,
  DiamondMinus, DiamondPercent, DiamondPlus, Diamond, Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, Dices, Diff,
  Disc2, Disc3, DiscAlbum, Disc, Divide, DnaOff, Dna, Dock, Dog, DollarSign, Donut
} from 'lucide-react';

// Icons map
export const ICONS = {
  'a-arrow-down': AArrowDown,
  'a-arrow-up': AArrowUp,
  'folder': Folder,
  'folder-open': FolderOpen,
  'file': File,
  'video': Video,
  'music': Music,
  'home': Home,
  'lock': Lock,
  'volume-2': Volume2,
  'share': Share,
  'info': Info,
  'heart': Heart,
  'shopping-bag': ShoppingBag,
  'user': User,
  'alert-circle': AlertCircle,
  'bell': Bell,
  'image': Image,
  'send': Send,
  'a-large-small': ALargeSmall,
  'calendar': Calendar,
  'inbox': Inbox,
  'mail': Mail,
  'accessibility': Accessibility,
  'shopping-cart': ShoppingCart,
  'message-circle': MessageCircle,
  'package': Package,
  'activity': Activity,
  'star': Star,
  'refresh-cw': RefreshCw,
  'search': Search,
  'air-vent': AirVent,
  'airplay': Airplay,
  'alarm-clock-check': AlarmClockCheck,
  'alarm-clock-minus': AlarmClockMinus,
  'alarm-clock-off': AlarmClockOff,
  'alarm-clock-plus': AlarmClockPlus,
  'alarm-clock': AlarmClock,
  'alarm-smoke': AlarmSmoke,
  'album': Album,
  'align-center-horizontal': AlignCenterHorizontal,
  'align-center-vertical': AlignCenterVertical,
  'align-center': AlignCenter,
  'align-end-horizontal': AlignEndHorizontal,
  'align-end-vertical': AlignEndVertical,
  'align-horizontal-distribute-center': AlignHorizontalDistributeCenter,
  'align-horizontal-distribute-end': AlignHorizontalDistributeEnd,
  'align-horizontal-distribute-start': AlignHorizontalDistributeStart,
  'align-horizontal-justify-center': AlignHorizontalJustifyCenter,
  'align-horizontal-justify-end': AlignHorizontalJustifyEnd,
  'align-horizontal-justify-start': AlignHorizontalJustifyStart,
  'align-horizontal-space-around': AlignHorizontalSpaceAround,
  'align-horizontal-space-between': AlignHorizontalSpaceBetween,
  'align-justify': AlignJustify,
  'align-left': AlignLeft,
  'align-right': AlignRight,
  'align-start-horizontal': AlignStartHorizontal,
  'align-start-vertical': AlignStartVertical,
  'align-vertical-distribute-center': AlignVerticalDistributeCenter,
  'align-vertical-distribute-end': AlignVerticalDistributeEnd,
  'align-vertical-distribute-start': AlignVerticalDistributeStart,
  'align-vertical-justify-center': AlignVerticalJustifyCenter,
  'align-vertical-justify-end': AlignVerticalJustifyEnd,
  'align-vertical-justify-start': AlignVerticalJustifyStart,
  'align-vertical-space-around': AlignVerticalSpaceAround,
  'align-vertical-space-between': AlignVerticalSpaceBetween,
  'ambulance': Ambulance,
  'ampersand': Ampersand,
  'ampersands': Ampersands,
  'amphora': Amphora,
  'anchor': Anchor,
  'angry': Angry,
  'annoyed': Annoyed,
  'antenna': Antenna,
  'anvil': Anvil,
  'aperture': Aperture,
  'app-window-mac': AppWindowMac,
  'app-window': AppWindow,
  'apple': Apple,
  'archive-restore': ArchiveRestore,
  'archive-x': ArchiveX,
  'archive': Archive,
  'armchair': Armchair,
  'arrow-big-down-dash': ArrowBigDownDash,
  'arrow-big-down': ArrowBigDown,
  'arrow-big-left-dash': ArrowBigLeftDash,
  'arrow-big-left': ArrowBigLeft,
  'arrow-big-right-dash': ArrowBigRightDash,
  'arrow-big-right': ArrowBigRight,
  'arrow-big-up-dash': ArrowBigUpDash,
  'arrow-big-up': ArrowBigUp,
  'arrow-down-0-1': ArrowDown01,
  'arrow-down-1-0': ArrowDown10,
  'arrow-down-a-z': ArrowDownAZ,
  'arrow-down-from-line': ArrowDownFromLine,
  'arrow-down-left': ArrowDownLeft,
  'arrow-down-narrow-wide': ArrowDownNarrowWide,
  'arrow-down-right': ArrowDownRight,
  'arrow-down-to-dot': ArrowDownToDot,
  'arrow-down-to-line': ArrowDownToLine,
  'arrow-down-up': ArrowDownUp,
  'arrow-down-wide-narrow': ArrowDownWideNarrow,
  'arrow-down-z-a': ArrowDownZA,
  'arrow-down': ArrowDown,
  'arrow-left-from-line': ArrowLeftFromLine,
  'arrow-left-right': ArrowLeftRight,
  'arrow-left-to-line': ArrowLeftToLine,
  'arrow-left': ArrowLeft,
  'arrow-right-from-line': ArrowRightFromLine,
  'arrow-right-left': ArrowRightLeft,
  'arrow-right-to-line': ArrowRightToLine,
  'arrow-right': ArrowRight,
  'arrow-up-0-1': ArrowUp01,
  'arrow-up-1-0': ArrowUp10,
  'arrow-up-a-z': ArrowUpAZ,
  'arrow-up-down': ArrowUpDown,
  'arrow-up-from-dot': ArrowUpFromDot,
  'arrow-up-from-line': ArrowUpFromLine,
  'arrow-up-left': ArrowUpLeft,
  'arrow-up-narrow-wide': ArrowUpNarrowWide,
  'arrow-up-right': ArrowUpRight,
  'arrow-up-to-line': ArrowUpToLine,
  'arrow-up-wide-narrow': ArrowUpWideNarrow,
  'arrow-up-z-a': ArrowUpZA,
  'arrow-up': ArrowUp,
  'arrows-up-from-line': ArrowsUpFromLine,
  'asterisk': Asterisk,
  'at-sign': AtSign,
  'atom': Atom,
  'audio-lines': AudioLines,
  'audio-waveform': AudioWaveform,
  'award': Award,
  'axe': Axe,
  'axis-3d': Axis3D,
  'baby': Baby,
  'backpack': Backpack,
  'badge-alert': BadgeAlert,
  'badge-cent': BadgeCent,
  'badge-check': BadgeCheck,
  'badge-dollar-sign': BadgeDollarSign,
  'badge-euro': BadgeEuro,
  'badge-help': BadgeHelp,
  'badge-indian-rupee': BadgeIndianRupee,
  'badge-info': BadgeInfo,
  'badge-japanese-yen': BadgeJapaneseYen,
  'badge-minus': BadgeMinus,
  'badge-percent': BadgePercent,
  'badge-plus': BadgePlus,
  'badge-pound-sterling': BadgePoundSterling,
  'badge-russian-ruble': BadgeRussianRuble,
  'badge-swiss-franc': BadgeSwissFranc,
  'badge-x': BadgeX,
  'badge': Badge,
  'baggage-claim': BaggageClaim,
  'ban': Ban,
  'banana': Banana,
  'bandage': Bandage,
  'banknote': Banknote,
  'barcode': Barcode,
  'baseline': Baseline,
  'bath': Bath,
  'battery-charging': BatteryCharging,
  'battery-full': BatteryFull,
  'battery-low': BatteryLow,
  'battery-medium': BatteryMedium,
  'battery-warning': BatteryWarning,
  'battery': Battery,
  'beaker': Beaker,
  'bean-off': BeanOff,
  'bean': Bean,
  'bed-double': BedDouble,
  'bed-single': BedSingle,
  'bed': Bed,
  'beef': Beef,
  'beer-off': BeerOff,
  'beer': Beer,
  'bell-dot': BellDot,
  'bell-electric': BellElectric,
  'bell-minus': BellMinus,
  'bell-off': BellOff,
  'bell-plus': BellPlus,
  'bell-ring': BellRing,
  'Bell': Bell,
  'between-horizontal-end': BetweenHorizontalEnd,
  'between-horizontal-start': BetweenHorizontalStart,
  'between-vertical-end': BetweenVerticalEnd,
  'between-vertical-start': BetweenVerticalStart,
  'biceps-flexed': BicepsFlexed,
  'bike': Bike,
  'binary': Binary,
  'binoculars': Binoculars,
  'biohazard': Biohazard,
  'bird': Bird,
  'bitcoin': Bitcoin,
  'blend': Blend,
  'blinds': Blinds,
  'blocks': Blocks,
  'bluetooth-connected': BluetoothConnected,
  'bluetooth-off': BluetoothOff,
  'bluetooth-searching': BluetoothSearching,
  'bluetooth': Bluetooth,
  'bold': Bold,
  'bolt': Bolt,
  'bomb': Bomb,
  'bone': Bone,
  'book-a': BookA,
  'book-audio': BookAudio,
  'book-check': BookCheck,
  'book-copy': BookCopy,
  'book-dashed': BookDashed,
  'book-down': BookDown,
  'book-headphones': BookHeadphones,
  'book-heart': BookHeart,
  'book-image': BookImage,
  'book-key': BookKey,
  'book-lock': BookLock,
  'book-marked': BookMarked,
  'book-minus': BookMinus,
  'book-open-check': BookOpenCheck,
  'book-open-text': BookOpenText,
  'book-open': BookOpen,
  'book-plus': BookPlus,
  'book-text': BookText,
  'book-type': BookType,
  'book-up-2': BookUp2,
  'book-up': BookUp,
  'book-user': BookUser,
  'book-x': BookX,
  'book': Book,
  'bookmark-check': BookmarkCheck,
  'bookmark-minus': BookmarkMinus,
  'bookmark-plus': BookmarkPlus,
  'bookmark-x': BookmarkX,
  'bookmark': Bookmark,
  'boom-box': BoomBox,
  'bot-message-square': BotMessageSquare,
  'bot-off': BotOff,
  'bot': Bot,
  'box': Box,
  'boxes': Boxes,
  'braces': Braces,
  'brackets': Brackets,
  'brain-circuit': BrainCircuit,
  'brain-cog': BrainCog,
  'brain': Brain,
  'brick-wall': BrickWall,
  'briefcase-business': BriefcaseBusiness,
  'briefcase-conveyor-belt': BriefcaseConveyorBelt,
  'briefcase-medical': BriefcaseMedical,
  'briefcase': Briefcase
};


export interface IconData {
  name: string;
  icon?: React.ElementType;  // Icon component (for built-in icons like lucide-react)
  url?: string;  // URL for uploaded icons/images
}

// Props for IconSelector
interface IconSelectorProps {
  selectedIcon?: IconData | null;
  onSelectIcon?: (icon: IconData) => void;
}

export function IconSelector({
  onSelectIcon = () => {},
  selectedIcon,
}: IconSelectorProps) {
  const { icons: uploadedIcons } = useIcon();

  // Combine built-in and uploaded icons into a single array
  const combinedIcons = [
    ...Object.entries(ICONS).map(([name, Icon]) => ({
      name,
      icon: Icon,  // The icon here is a React component (e.g., `LucideIcon`)
      isUploaded: false as const,
      url: undefined,
    })),
    ...uploadedIcons.map((uploaded) => ({
      name: uploaded.name,
      url: uploaded.url,  // The URL for uploaded images
      isUploaded: true as const,
      icon: undefined,
    })),
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4">
        <h2 className="text-lg font-semibold">Icons</h2>
        <AiIconModal
          onSelectIcon={(iconName) => {
            console.log(`AI Icon Modal selected: ${iconName}`);
          }}
        />
      </div>

      <ScrollArea className="flex-1">
        <div className="grid grid-cols-3 gap-2 p-2">
          {combinedIcons.map((item, idx) => {
            const uniqueKey = item.isUploaded
              ? item.url
                ? `uploaded-${item.url}`
                : `uploaded-${item.name}-${idx}`
              : `builtin-${item.name}`;

            const isSelected = selectedIcon?.name === item.name;

            return (
              <div
                key={uniqueKey}
                onClick={() => {
                  console.log(`Icon clicked: ${item.name}`);
                  onSelectIcon(item);
                }}
              >
                <IconGridItem
                  name={item.name}
                  selected={isSelected}
                  icon={item.icon}  // Passing the icon if it's a built-in icon
                  url={item.url}    // Passing the URL for uploaded images
                  onClick={() => onSelectIcon(item)}
                />
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/* Render the selected icon or uploaded image in the center */}
      {selectedIcon && (
        <div className="mt-4 text-center">
          {selectedIcon.icon ? (
            // Lucide icon
            <selectedIcon.icon className="mx-auto h-10 w-10" />
          ) : selectedIcon.url ? (
            // Uploaded image
            <img
              src={selectedIcon.url}
              alt={selectedIcon.name}
              className="mx-auto max-w-full h-auto"
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
