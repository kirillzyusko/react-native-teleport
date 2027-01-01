import { HeaderBackButton } from "@react-navigation/elements";
import {
  type NativeStackNavigationOptions,
  type NativeStackNavigationProp,
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

import { ScreenNames } from "../../constants/screenNames";
import BottomSheet from "../../screens/BottomSheet";
import DeepNavigation from "../../screens/DeepNavigation/Screen1";
import DeepNavigationNested from "../../screens/DeepNavigation/Screen2";
import DynamicChildrenExample from "../../screens/DynamicChildren";
import FlexibleStyles from "../../screens/FlexibleStyles";
import Hook from "../../screens/Hook/Hook";
import InstagramFeed from "../../screens/Instagram/Feed";
import InstagramReels from "../../screens/Instagram/Reels";
import InstantRoot from "../../screens/InstantRoot";
import LayoutLoop from "../../screens/LayoutLoop";
import Menu from "../../screens/Menu";
import Messenger from "../../screens/Messenger";
import NestedPortalTouches from "../../screens/NestedPortalTouches";
import NestedStackPop from "../../screens/NestedStackPop";
import Orientation from "../../screens/Orientation";
import PersistedPortal from "../../screens/PersistedPortal";
import PhotoDetail from "../../screens/PhotoGallery/PhotoDetail";
import PhotoGallery from "../../screens/PhotoGallery/PhotoGallery";
import PortalBeforeHost from "../../screens/PortalBeforeHost";
import RecycleRepro from "../../screens/RecycleRepro";
import RichTextEditor from "../../screens/RichTextEditor";
import RNTouchableExample from "../../screens/RNTouchable";
import ScaledHost from "../../screens/ScaledHost";
import ScrollingSource from "../../screens/ScrollingSource";
import StableHostRemount from "../../screens/StableHostRemount";
import TeleportationOrder from "../../screens/TeleportationOrder";
import GestureHandlerTouchableExample from "../../screens/Touchable";
import TransitionReparent from "../../screens/TransitionReparent";
import TravelDetails from "../../screens/Travel/Details";
import TravelExplore from "../../screens/Travel/Explore";

import type { PostType } from "../../screens/Instagram/posts";
import type { Photo } from "../../screens/PhotoGallery/photos";
import type { ImageProps } from "react-native";

export type ExamplesStackParamList = {
  [ScreenNames.GESTURE_HANDLER_TOUCHABLE]: undefined;
  [ScreenNames.REACT_NATIVE_TOUCHABLE]: undefined;
  [ScreenNames.MENU]: undefined;
  [ScreenNames.DYNAMIC_CHILDREN]: undefined;
  [ScreenNames.INSTANT_ROOT]: undefined;
  [ScreenNames.HOOKS]: undefined;
  [ScreenNames.FLEXIBLE_STYLES]: undefined;
  [ScreenNames.BOTTOM_SHEET]: undefined;
  [ScreenNames.MESSENGER]: undefined;
  [ScreenNames.PORTAL_BEFORE_HOST]: undefined;
  [ScreenNames.RECYCLING]: undefined;
  [ScreenNames.INSTAGRAM_FEED]: undefined;
  [ScreenNames.INSTAGRAM_REELS]: {
    post: PostType;
  };
  [ScreenNames.NAVIGATION_LIFECYCLE]: undefined;
  [ScreenNames.NAVIGATION_LIFECYCLE_NESTED]: undefined;
  [ScreenNames.TRAVEL_EXPLORE]: undefined;
  [ScreenNames.TRAVEL_DETAILS]: {
    image: ImageProps["source"];
    header: string;
    text: string;
    location: string;
    rating: string;
  };
  [ScreenNames.TELEPORTATION_ORDER]: undefined;
  [ScreenNames.RICH_TEXT_EDITOR]: undefined;
  [ScreenNames.PERSISTED_PORTAL]: undefined;
  [ScreenNames.PHOTO_GALLERY]: undefined;
  [ScreenNames.PHOTO_DETAIL]: { photo: Photo };
  [ScreenNames.ORIENTATION]: undefined;
  [ScreenNames.SCALED_HOST]: undefined;
  [ScreenNames.TRANSITION_REPARENT]: undefined;
  [ScreenNames.STABLE_HOST_REMOUNT]: undefined;
  [ScreenNames.NESTED_STACK_POP]: undefined;
  [ScreenNames.SCROLLING_SOURCE]: undefined;
  [ScreenNames.LAYOUT_LOOP]: undefined;
  [ScreenNames.NESTED_PORTAL_TOUCHES]: undefined;
};

const Stack = createNativeStackNavigator<ExamplesStackParamList>();

function withBackButton(title: string) {
  return ({
    navigation,
  }: {
    navigation: Pick<ExamplesStackNavigation, "goBack">;
  }): NativeStackNavigationOptions => ({
    title,
    headerLeft: ({ label, tintColor }) => (
      <HeaderBackButton
        label={label}
        testID="go_back"
        tintColor={tintColor}
        onPress={navigation.goBack}
      />
    ),
  });
}

const options = {
  [ScreenNames.GESTURE_HANDLER_TOUCHABLE]: {
    title: "GestureHandler Touchable",
  },
  [ScreenNames.REACT_NATIVE_TOUCHABLE]: {
    title: "RN Touchable",
  },
  [ScreenNames.MENU]: {
    title: "Menu",
    headerShown: false,
  },
  [ScreenNames.DYNAMIC_CHILDREN]: {
    title: "Dynamic children",
  },
  [ScreenNames.INSTANT_ROOT]: {
    title: "Instant root",
  },
  [ScreenNames.HOOKS]: {
    title: "Hooks",
  },
  [ScreenNames.FLEXIBLE_STYLES]: {
    title: "Flexible styles",
  },
  [ScreenNames.BOTTOM_SHEET]: {
    title: "Bottom sheet",
  },
  [ScreenNames.MESSENGER]: {
    title: "Messenger",
  },
  [ScreenNames.PORTAL_BEFORE_HOST]: {
    title: "Portal Before Host",
  },
  [ScreenNames.RECYCLING]: {
    title: "Recycling",
  },
  [ScreenNames.INSTAGRAM_FEED]: {
    headerShown: false,
  },
  [ScreenNames.INSTAGRAM_REELS]: {
    headerShown: false,
    animation: "none" as const,
    presentation: "transparentModal" as const,
  },
  [ScreenNames.NAVIGATION_LIFECYCLE]: {
    title: "Navigation/Lifecycle",
  },
  [ScreenNames.NAVIGATION_LIFECYCLE_NESTED]: {
    title: "Navigation/Lifecycle",
  },
  [ScreenNames.TRAVEL_EXPLORE]: {
    headerShown: false,
  },
  [ScreenNames.TRAVEL_DETAILS]: {
    headerShown: false,
  },
  [ScreenNames.TELEPORTATION_ORDER]: {
    title: "Teleportation order",
  },
  [ScreenNames.RICH_TEXT_EDITOR]: withBackButton("Rich Text Editor"),
  [ScreenNames.PERSISTED_PORTAL]: {
    title: "Persisted Portal (above navigator)",
  },
  [ScreenNames.PHOTO_GALLERY]: {
    title: "Photo Gallery",
  },
  [ScreenNames.PHOTO_DETAIL]: {
    headerShown: false,
    animation: "none" as const,
    presentation: "containedTransparentModal" as const,
  },
  [ScreenNames.ORIENTATION]: { title: "Orientation" },
  [ScreenNames.SCALED_HOST]: { title: "Context menu (scaled host)" },
  [ScreenNames.TRANSITION_REPARENT]: { headerShown: false },
  [ScreenNames.STABLE_HOST_REMOUNT]: { headerShown: false },
  [ScreenNames.NESTED_STACK_POP]: { headerShown: false },
  [ScreenNames.SCROLLING_SOURCE]: { title: "Scrolling portal source" },
  [ScreenNames.LAYOUT_LOOP]: withBackButton("Layout loop"),
  [ScreenNames.NESTED_PORTAL_TOUCHES]: { title: "Nested portal touches" },
};

const ExamplesStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      component={GestureHandlerTouchableExample}
      name={ScreenNames.GESTURE_HANDLER_TOUCHABLE}
      options={options[ScreenNames.GESTURE_HANDLER_TOUCHABLE]}
    />
    <Stack.Screen
      component={RNTouchableExample}
      name={ScreenNames.REACT_NATIVE_TOUCHABLE}
      options={options[ScreenNames.REACT_NATIVE_TOUCHABLE]}
    />
    <Stack.Screen
      component={Menu}
      name={ScreenNames.MENU}
      options={options[ScreenNames.MENU]}
    />
    <Stack.Screen
      component={DynamicChildrenExample}
      name={ScreenNames.DYNAMIC_CHILDREN}
      options={options[ScreenNames.DYNAMIC_CHILDREN]}
    />
    <Stack.Screen
      component={InstantRoot}
      name={ScreenNames.INSTANT_ROOT}
      options={options[ScreenNames.INSTANT_ROOT]}
    />
    <Stack.Screen
      component={Hook}
      name={ScreenNames.HOOKS}
      options={options[ScreenNames.HOOKS]}
    />
    <Stack.Screen
      component={FlexibleStyles}
      name={ScreenNames.FLEXIBLE_STYLES}
      options={options[ScreenNames.FLEXIBLE_STYLES]}
    />
    <Stack.Screen
      component={BottomSheet}
      name={ScreenNames.BOTTOM_SHEET}
      options={options[ScreenNames.BOTTOM_SHEET]}
    />
    <Stack.Screen
      component={Messenger}
      name={ScreenNames.MESSENGER}
      options={options[ScreenNames.MESSENGER]}
    />
    <Stack.Screen
      component={PortalBeforeHost}
      name={ScreenNames.PORTAL_BEFORE_HOST}
      options={options[ScreenNames.PORTAL_BEFORE_HOST]}
    />
    <Stack.Screen
      component={RecycleRepro}
      name={ScreenNames.RECYCLING}
      options={options[ScreenNames.RECYCLING]}
    />
    <Stack.Screen
      component={InstagramFeed}
      name={ScreenNames.INSTAGRAM_FEED}
      options={options[ScreenNames.INSTAGRAM_FEED]}
    />
    <Stack.Screen
      component={InstagramReels}
      name={ScreenNames.INSTAGRAM_REELS}
      options={options[ScreenNames.INSTAGRAM_REELS]}
    />
    <Stack.Screen
      component={DeepNavigation}
      name={ScreenNames.NAVIGATION_LIFECYCLE}
      options={options[ScreenNames.NAVIGATION_LIFECYCLE]}
    />
    <Stack.Screen
      component={DeepNavigationNested}
      name={ScreenNames.NAVIGATION_LIFECYCLE_NESTED}
      options={options[ScreenNames.NAVIGATION_LIFECYCLE_NESTED]}
    />
    <Stack.Screen
      component={TravelExplore}
      name={ScreenNames.TRAVEL_EXPLORE}
      options={options[ScreenNames.TRAVEL_EXPLORE]}
    />
    <Stack.Screen
      component={TravelDetails}
      name={ScreenNames.TRAVEL_DETAILS}
      options={options[ScreenNames.TRAVEL_DETAILS]}
    />
    <Stack.Screen
      component={TeleportationOrder}
      name={ScreenNames.TELEPORTATION_ORDER}
      options={options[ScreenNames.TELEPORTATION_ORDER]}
    />
    <Stack.Screen
      component={RichTextEditor}
      name={ScreenNames.RICH_TEXT_EDITOR}
      options={options[ScreenNames.RICH_TEXT_EDITOR]}
    />
    <Stack.Screen
      component={PersistedPortal}
      name={ScreenNames.PERSISTED_PORTAL}
      options={options[ScreenNames.PERSISTED_PORTAL]}
    />
    <Stack.Screen
      component={PhotoGallery}
      name={ScreenNames.PHOTO_GALLERY}
      options={options[ScreenNames.PHOTO_GALLERY]}
    />
    <Stack.Screen
      component={PhotoDetail}
      name={ScreenNames.PHOTO_DETAIL}
      options={options[ScreenNames.PHOTO_DETAIL]}
    />
    <Stack.Screen
      component={Orientation}
      name={ScreenNames.ORIENTATION}
      options={options[ScreenNames.ORIENTATION]}
    />
    <Stack.Screen
      component={ScaledHost}
      name={ScreenNames.SCALED_HOST}
      options={options[ScreenNames.SCALED_HOST]}
    />
    <Stack.Screen
      component={TransitionReparent}
      name={ScreenNames.TRANSITION_REPARENT}
      options={options[ScreenNames.TRANSITION_REPARENT]}
    />
    <Stack.Screen
      component={StableHostRemount}
      name={ScreenNames.STABLE_HOST_REMOUNT}
      options={options[ScreenNames.STABLE_HOST_REMOUNT]}
    />
    <Stack.Screen
      component={NestedStackPop}
      name={ScreenNames.NESTED_STACK_POP}
      options={options[ScreenNames.NESTED_STACK_POP]}
    />
    <Stack.Screen
      component={ScrollingSource}
      name={ScreenNames.SCROLLING_SOURCE}
      options={options[ScreenNames.SCROLLING_SOURCE]}
    />
    <Stack.Screen
      component={LayoutLoop}
      name={ScreenNames.LAYOUT_LOOP}
      options={options[ScreenNames.LAYOUT_LOOP]}
    />
    <Stack.Screen
      component={NestedPortalTouches}
      name={ScreenNames.NESTED_PORTAL_TOUCHES}
      options={options[ScreenNames.NESTED_PORTAL_TOUCHES]}
    />
  </Stack.Navigator>
);

export type ExamplesStackNavigation =
  NativeStackNavigationProp<ExamplesStackParamList>;

export default ExamplesStack;
