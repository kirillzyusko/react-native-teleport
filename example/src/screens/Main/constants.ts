import { ScreenNames } from "../../constants/screenNames";

import type { Example } from "./types";

export const demos: Example[] = [
  {
    title: "Bottom sheet",
    testID: "bottom_sheet",
    info: { screen: ScreenNames.BOTTOM_SHEET },
    icons: "📱",
  },
  {
    title: "Instagram Reels",
    testID: "reels",
    info: { screen: ScreenNames.INSTAGRAM_FEED },
    icons: "🎞",
  },
  {
    title: "Menu",
    testID: "menu",
    info: { screen: ScreenNames.MENU },
    icons: "📋",
  },
  {
    title: "Messenger",
    testID: "messenger",
    info: { screen: ScreenNames.MESSENGER },
    icons: "💬",
  },
  {
    title: "Photo Gallery",
    testID: "photo_gallery",
    info: { screen: ScreenNames.PHOTO_GALLERY },
    icons: "📸",
  },
  {
    title: "Rich Text Editor",
    testID: "rich_text_editor",
    info: { screen: ScreenNames.RICH_TEXT_EDITOR },
    icons: "📝",
  },
  {
    title: "Teleportation order",
    testID: "teleportation_order",
    info: { screen: ScreenNames.TELEPORTATION_ORDER },
    icons: "🛸",
  },
  {
    title: "Travel",
    testID: "travel",
    info: { screen: ScreenNames.TRAVEL_EXPLORE },
    icons: "🚧 🏝️",
  },
];

export const fixtures: Example[] = [
  {
    title: "GestureHandler Touchable",
    testID: "gesture_handler_touchable",
    info: { screen: ScreenNames.GESTURE_HANDLER_TOUCHABLE },
    icons: "👆🧬",
  },
  {
    title: "React Native Touchable",
    testID: "react_native_touchable",
    info: { screen: ScreenNames.REACT_NATIVE_TOUCHABLE },
    icons: "👆🔮",
  },
  {
    title: "Dynamic children",
    testID: "dynamic_children",
    info: { screen: ScreenNames.DYNAMIC_CHILDREN },
    icons: "🌀",
  },
  {
    title: "Instant root",
    testID: "instant_root",
    info: { screen: ScreenNames.INSTANT_ROOT },
    icons: "⏱️",
  },
  {
    title: "Hooks",
    testID: "hooks",
    info: { screen: ScreenNames.HOOKS },
    icons: "🎣",
  },
  {
    title: "Flexible styles",
    testID: "flexible_styles",
    info: { screen: ScreenNames.FLEXIBLE_STYLES },
    icons: "💪",
  },
  {
    title: "Portal Before Host",
    testID: "portal_before_host",
    info: { screen: ScreenNames.PORTAL_BEFORE_HOST },
    icons: "🔄",
  },
  {
    title: "Navigation/Lifecycle",
    testID: "navigation-lifecycle",
    info: { screen: ScreenNames.NAVIGATION_LIFECYCLE },
    icons: "♻️",
  },
  {
    title: "Recycling",
    testID: "recycling",
    info: { screen: ScreenNames.RECYCLING },
    icons: "🗑️",
  },
  {
    title: "Persisted Portal",
    testID: "persisted_portal",
    info: { screen: ScreenNames.PERSISTED_PORTAL },
    icons: "🪂",
  },
  {
    title: "Orientation",
    testID: "orientation",
    info: { screen: ScreenNames.ORIENTATION },
    icons: "🧭",
  },
  {
    title: "Context menu (scaled host)",
    testID: "scaled_host",
    info: { screen: ScreenNames.SCALED_HOST },
    icons: "📐",
  },
  {
    title: "Reparent during native-stack pop",
    testID: "transition_reparent",
    info: { screen: ScreenNames.TRANSITION_REPARENT },
    icons: "↗️💥",
  },
  {
    title: "Stable host remount",
    testID: "stable_host_remount",
    info: { screen: ScreenNames.STABLE_HOST_REMOUNT },
    icons: "🧨",
  },
  {
    title: "Nested stack pop",
    testID: "nested_stack_pop",
    info: { screen: ScreenNames.NESTED_STACK_POP },
    icons: "🫥",
  },
  {
    title: "Scrolling portal source",
    testID: "scrolling_source",
    info: { screen: ScreenNames.SCROLLING_SOURCE },
    icons: "📜",
  },
  {
    title: "Layout loop",
    testID: "layout_loop",
    info: { screen: ScreenNames.LAYOUT_LOOP },
    icons: "🔁",
  },
  {
    title: "Nested portal touches",
    testID: "nested_portal_touches",
    info: { screen: ScreenNames.NESTED_PORTAL_TOUCHES },
    icons: "🪆",
  },
];
