import type { ScreenNames } from "../../constants/screenNames";

export type ExampleScreen =
  | ScreenNames.GESTURE_HANDLER_TOUCHABLE
  | ScreenNames.REACT_NATIVE_TOUCHABLE
  | ScreenNames.MENU
  | ScreenNames.DYNAMIC_CHILDREN
  | ScreenNames.INSTANT_ROOT
  | ScreenNames.HOOKS
  | ScreenNames.FLEXIBLE_STYLES
  | ScreenNames.PORTAL_BEFORE_HOST
  | ScreenNames.RECYCLING
  | ScreenNames.NAVIGATION_LIFECYCLE
  | ScreenNames.INSTAGRAM_FEED
  | ScreenNames.BOTTOM_SHEET
  | ScreenNames.MESSENGER
  | ScreenNames.TRAVEL_EXPLORE
  | ScreenNames.TELEPORTATION_ORDER
  | ScreenNames.RICH_TEXT_EDITOR
  | ScreenNames.PERSISTED_PORTAL
  | ScreenNames.PHOTO_GALLERY
  | ScreenNames.ORIENTATION
  | ScreenNames.SCALED_HOST
  | ScreenNames.TRANSITION_REPARENT
  | ScreenNames.STABLE_HOST_REMOUNT
  | ScreenNames.NESTED_STACK_POP
  | ScreenNames.SCROLLING_SOURCE
  | ScreenNames.LAYOUT_LOOP
  | ScreenNames.NESTED_PORTAL_TOUCHES;

export type Example = {
  testID: string;
  title: string;
  info: ExampleScreen;
  icons: string;
};
