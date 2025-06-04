"use server"

import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

// List of available icons
const AVAILABLE_ICONS = [
  "a-arrow-down", "a-arrow-up", "Folder", "FolderOpen", "File","Video","Music","Home","Lock","Volume2", "Share","Info", "Heart","Shoppingbag", "User","AlertCircle","Bell","Image","Send", "a-large-small", "Calendar","Inbox","Mail", "accessibility", "ShoppingCart","MessageCircle", "Package", "ShoppingBag", "Activity", "Star", "RefreshCw", "Search", "air-vent", "airplay", "alarm-clock-check", "alarm-clock-minus", "alarm-clock-off", "alarm-clock-plus", "alarm-clock", "alarm-smoke", "album", "align-center-horizontal", "align-center-vertical", "align-center", "align-end-horizontal", "align-end-vertical", "align-horizontal-distribute-center", "align-horizontal-distribute-end", "align-horizontal-distribute-start", "align-horizontal-justify-center", "align-horizontal-justify-end", "align-horizontal-justify-start", "align-horizontal-space-around", "align-horizontal-space-between", "align-justify", "align-left", "align-right", "align-start-horizontal", "align-start-vertical", "align-vertical-distribute-center", "align-vertical-distribute-end", "align-vertical-distribute-start", "align-vertical-justify-center", "align-vertical-justify-end", "align-vertical-justify-start", "align-vertical-space-around", "align-vertical-space-between", "ambulance", "ampersand", "ampersands", "amphora", "anchor", "angry", "annoyed", "antenna", "anvil", "aperture", "app-window-mac", "app-window", "apple", "archive-restore", "archive-x", "archive", "armchair", "arrow-big-down-dash", "arrow-big-down", "arrow-big-left-dash", "arrow-big-left", "arrow-big-right-dash", "arrow-big-right", "arrow-big-up-dash", "arrow-big-up", "arrow-down-0-1", "arrow-down-1-0", "arrow-down-a-z", "arrow-down-from-line", "arrow-down-left", "arrow-down-narrow-wide", "arrow-down-right", "arrow-down-to-dot", "arrow-down-to-line", "arrow-down-up", "arrow-down-wide-narrow", "arrow-down-z-a", "arrow-down", "arrow-left-from-line", "arrow-left-right", "arrow-left-to-line", "arrow-left", "arrow-right-from-line", "arrow-right-left", "arrow-right-to-line", "arrow-right", "arrow-up-0-1", "arrow-up-1-0", "arrow-up-a-z", "arrow-up-down", "arrow-up-from-dot", "arrow-up-from-line", "arrow-up-left", "arrow-up-narrow-wide", "arrow-up-right", "arrow-up-to-line", "arrow-up-wide-narrow", "arrow-up-z-a", "arrow-up", "arrows-up-from-line", "asterisk", "at-sign", "atom", "audio-lines", "audio-waveform", "award", "axe", "axis-3d", "baby", "backpack", "badge-alert", "badge-cent", "badge-check", "badge-dollar-sign", "badge-euro", "badge-help", "badge-indian-rupee", "badge-info", "badge-japanese-yen", "badge-minus", "badge-percent", "badge-plus", "badge-pound-sterling", "badge-russian-ruble", "badge-swiss-franc", "badge-x", "badge", "baggage-claim", "ban", "banana", "bandage", "banknote", "barcode", "baseline", "bath", "battery-charging", "battery-full", "battery-low", "battery-medium", "battery-warning", "battery", "beaker", "bean-off", "bean", "bed-double", "bed-single", "bed", "beef", "beer-off", "beer", "bell-dot", "bell-electric", "bell-minus", "bell-off", "bell-plus", "bell-ring", "bell", "between-horizontal-end", "between-horizontal-start", "between-vertical-end", "between-vertical-start", "biceps-flexed", "bike", "binary", "binoculars", "biohazard", "bird", "bitcoin", "blend", "blinds", "blocks", "bluetooth-connected", "bluetooth-off", "bluetooth-searching", "bluetooth", "bold", "bolt", "bomb", "bone", "book-a", "book-audio", "book-check", "book-copy", "book-dashed", "book-down", "book-headphones", "book-heart", "book-image", "book-key", "book-lock", "book-marked", "book-minus", "book-open-check", "book-open-text", "book-open", "book-plus", "book-text", "book-type", "book-up-2", "book-up", "book-user", "book-x", "book", "bookmark-check", "bookmark-minus", "bookmark-plus", "bookmark-x", "bookmark", "boom-box", "bot-message-square", "bot-off", "bot", "box", "boxes", "braces", "brackets", "brain-circuit", "brain-cog", "brain", "brick-wall", "briefcase-business", "briefcase-conveyor-belt", "briefcase-medical", "briefcase", "bring-to-front", "brush", "bug-off", "bug-play", "bug", "building-2", "building", "bus-front", "bus", "cable-car", "cable", "cake-slice", "cake", "calculator", "calendar-1", "calendar-arrow-down", "calendar-arrow-up", "calendar-check-2", "calendar-check", "calendar-clock", "calendar-cog", "calendar-days", "calendar-fold", "calendar-heart", "calendar-minus-2", "calendar-minus", "calendar-off", "calendar-plus-2", "calendar-plus", "calendar-range", "calendar-search", "calendar-sync", "calendar-x-2", "calendar-x", "calendar", "camera-off", "camera", "candy-cane", "candy-off", "candy", "cannabis", "captions-off", "captions", "car-front", "car-taxi-front", "car", "caravan", "carrot", "case-lower", "case-sensitive", "case-upper", "cassette-tape", "cast", "castle", "cat", "cctv", "chart-area", "chart-bar-big", "chart-bar-decreasing", "chart-bar-increasing", "chart-bar-stacked", "chart-bar", "chart-candlestick", "chart-column-big", "chart-column-decreasing", "chart-column-increasing", "chart-column-stacked", "chart-column", "chart-gantt", "chart-line", "chart-network", "chart-no-axes-column-decreasing", "chart-no-axes-column-increasing", "chart-no-axes-column", "chart-no-axes-combined", "chart-no-axes-gantt", "chart-pie", "chart-scatter", "chart-spline", "check-check", "check", "chef-hat", "cherry", "chevron-down", "chevron-first", "chevron-last", "chevron-left", "chevron-right", "chevron-up", "chevrons-down-up", "chevrons-down", "chevrons-left-right-ellipsis", "chevrons-left-right", "chevrons-left", "chevrons-right-left", "chevrons-right", "chevrons-up-down", "chevrons-up", "chrome", "church", "cigarette-off", "cigarette", "circle-alert", "circle-arrow-down", "circle-arrow-left", "circle-arrow-out-down-left", "circle-arrow-out-down-right", "circle-arrow-out-up-left", "circle-arrow-out-up-right", "circle-arrow-right", "circle-arrow-up", "circle-check-big", "circle-check", "circle-chevron-down", "circle-chevron-left", "circle-chevron-right", "circle-chevron-up", "circle-dashed", "circle-divide", "circle-dollar-sign", "circle-dot-dashed", "circle-dot", "circle-ellipsis", "circle-equal", "circle-fading-arrow-up", "circle-fading-plus", "circle-gauge", "circle-help", "circle-minus", "circle-off", "circle-parking-off", "circle-parking", "circle-pause", "circle-percent", "circle-play", "circle-plus", "circle-power", "circle-slash-2", "circle-slash", "circle-stop", "circle-user-round", "circle-user", "circle-x", "circle", "circuit-board", "citrus", "clapperboard", "clipboard-check", "clipboard-copy", "clipboard-list", "clipboard-minus", "clipboard-paste", "clipboard-pen-line", "clipboard-pen", "clipboard-plus", "clipboard-type", "clipboard-x", "clipboard", "clock-1", "clock-10", "clock-11", "clock-12", "clock-2", "clock-3", "clock-4", "clock-5", "clock-6", "clock-7", "clock-8", "clock-9", "clock-alert", "clock-arrow-down", "clock-arrow-up", "Clock", "cloud-alert", "cloud-cog", "cloud-download", "cloud-drizzle", "cloud-fog", "cloud-hail", "cloud-lightning", "cloud-moon-rain", "cloud-moon", "cloud-off", "cloud-rain-wind", "cloud-rain", "cloud-snow", "cloud-sun-rain", "cloud-sun", "cloud-upload", "cloud", "cloudy", "clover", "club", "code-xml", "code", "codepen", "codesandbox", "coffee", "cog", "coins", "columns-2", "columns-3", "columns-4", "combine", "command", "compass", "component", "computer", "concierge-bell", "cone", "construction", "contact-round", "contact", "container", "contrast", "cookie", "cooking-pot", "copy-check", "copy-minus", "copy-plus", "copy-slash", "copy-x", "copy", "copyleft", "copyright", "corner-down-left", "corner-down-right", "corner-left-down", "corner-left-up", "corner-right-down", "corner-right-up", "corner-up-left", "corner-up-right", "cpu", "creative-commons", "credit-card", "croissant", "crop", "cross", "crosshair", "crown", "cuboid", "cup-soda", "currency", "cylinder", "dam", "database-backup", "database-zap", "database", "delete", "dessert", "diameter", "diamond-minus", "diamond-percent", "diamond-plus", "diamond", "dice-1", "dice-2", "dice-3", "dice-4", "dice-5", "dice-6", "dices", "diff", "disc-2", "disc-3", "disc-album", "disc", "divide", "dna-off", "dna", "dock", "dog", "dollar-sign", "donut"

] as const

type IconName = typeof AVAILABLE_ICONS[number]

interface IconResponse {
  icons: string[]
}

interface IconRequest {
  prompt: string
}

// Function to find similar icon names
function findSimilarIcons(query: string): IconName[] {
  query = query.toLowerCase()
  
  // Direct matches
  const directMatches = AVAILABLE_ICONS.filter(icon => 
    icon.toLowerCase().includes(query) ||
    query.includes(icon.toLowerCase())
  )
  
  // Common alternatives
  const alternatives: Record<string, IconName[]> = {
    'cycle': ['RefreshCw', 'Activity', 'Clock'],
    'rotate': ['RefreshCw', 'Activity', 'Clock'],
    'spin': ['RefreshCw', 'Activity', 'Clock'],
    'refresh': ['RefreshCw', 'Activity', 'Clock'],
    'Shopping': ['ShoppingCart', 'ShoppingBag', 'Package'],
    'cart': ['ShoppingCart', 'ShoppingBag', 'Package'],
    'bag': ['ShoppingBag', 'Package', 'ShoppingCart'],
    'message': ['MessageCircle', 'Mail', 'Send'],
    'Chat': ['MessageCircle', 'Mail', 'Send'],
    'email': ['Mail', 'Send', 'Inbox'],
    'time': ['Clock', 'Calendar', 'Activity'],
    'schedule': ['Calendar', 'Clock', 'Activity'],
    'secure': ['Lock', 'AlertCircle', 'Bell'],
    'security': ['Lock', 'AlertCircle', 'Bell'],
    'profile': ['User', 'Star', 'Heart'],
    'person': ['User', 'Star', 'Heart'],
    'avatar': ['User', 'Star', 'Heart'],
    'arrow': ['a-arrow-down', 'a-arrow-up', 'arrow-left', 'arrow-right', 'arrow-big-down', 'arrow-big-up', 'arrow-left-right', 'arrow-up-down'],
    'align': ['align-center', 'align-left', 'align-right'],
    'battery': ['battery-full', 'battery-low', 'battery-charging', 'battery-medium', 'battery-warning'],
    'cloud': ['cloud', 'cloudy', 'cloud-download', 'cloud-upload', 'cloud-rain', 'cloud-lightning', 'cloud-snow'],
    'check': ['check', 'check-check'],
    'alarm': ['alarm-clock', 'alarm-clock-check', 'alarm-clock-off', 'alarm-clock-plus', 'alarm-clock-minus'],
    'shopping': ['Shoppingbag', 'ShoppingCart', 'Package'],
    'Food': ['cake', 'coffee', 'beer', 'banana', 'candy-cane', 'croissant', 'cake-slice'],
    'user': ['User'],
    'mail': ['Mail', 'Send', 'Inbox'],
    'clock': ['Clock', 'calendar'],
    'Security': ['Lock'],
    'chat': [ 'Mail', 'Send'],
    'Camera': ['camera', 'camera-off'],
    'apple': ['apple'],
    'diamond': ['diamond', 'diamond-plus', 'diamond-minus'],
    'badge': ['badge', 'badge-check', 'badge-x', 'badge-percent', 'badge-dollar-sign'],
    'info': ['Info'],
    'food': [ 'beef'],
    'social': ['Share'],
    'music': ['Music', 'audio-waveform'],
    'volume': ['Volume2'],
    'tv': [ 'Video'],
    'home': ['Home'],
    'search': ['Search', 'bluetooth-searching', 'calendar-search'],
    'file': ['File',  'Folder', 'FolderOpen'],
    'star': ['Star'],
    'heart': ['Heart', 'calendar-heart','book-heart'],
    'camera': ['camera', 'camera-off', 'Image'],
    'Arrow': ['a-arrow-down', 'a-arrow-up', 'arrow-left', 'arrow-right']
  };
  
  
  

  // Check for alternative matches
  for (const [key, values] of Object.entries(alternatives)) {
    if (query.includes(key)) {
      return values as IconName[]
    }
  }

  // If we have direct matches, use them
  if (directMatches.length > 0) {
    return directMatches.slice(0, 3) as IconName[]
  }

  // Default fallback icons
  return ['Search', 'Star', 'Heart'] as IconName[]
}

export async function POST(req: Request) {
  try {
    const body = await req.json() as IconRequest
    const prompt = body.prompt || ''

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: `You are an AI that suggests icon names from this specific list of available icons:
          ${AVAILABLE_ICONS.join(', ')}
          
          When given a prompt, analyze it and return exactly 3 icon names that best match the request.
          Return your response in this exact format, with no additional text:
          {"icons": ["IconName1", "IconName2", "IconName3"]}
          
          Make sure to ONLY use icon names from the provided list.
          If you're not sure about the exact icon names, prefer using general-purpose icons like Search, Star, or Heart.`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 150
    })

    const response = completion.choices[0].message.content
    if (!response) {
      const fallbackIcons = findSimilarIcons(prompt)
      return NextResponse.json({ icons: fallbackIcons })
    }

    try {
      const suggestions = JSON.parse(response) as IconResponse
      if (!suggestions.icons || !Array.isArray(suggestions.icons)) {
        const fallbackIcons = findSimilarIcons(prompt)
        return NextResponse.json({ icons: fallbackIcons })
      }

      // Validate that all suggested icons exist in our list
      const validIcons = suggestions.icons.filter((icon): icon is IconName => 
        AVAILABLE_ICONS.includes(icon as IconName)
      )
      
      if (validIcons.length === 3) {
        return NextResponse.json({ icons: validIcons })
      }

      // If we don't have valid suggestions from OpenAI, use our fallback method
      const fallbackIcons = findSimilarIcons(prompt)
      return NextResponse.json({ icons: fallbackIcons })

    } catch (parseError) {
      console.error('Parse error:', parseError)
      const fallbackIcons = findSimilarIcons(prompt)
      return NextResponse.json({ icons: fallbackIcons })
    }

  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json({ 
      icons: ['Search', 'Star', 'Heart'] as IconName[]
    }, { 
      status: 200
    })
  }
}

