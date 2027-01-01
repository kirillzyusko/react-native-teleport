import type { ScreenNames } from "../../constants/screenNames";
import type { ExamplesStackParamList } from "../../navigation/ExamplesStack";
import type { NavigatorScreenParams } from "@react-navigation/native";

export type ExampleScreen = Extract<
  NavigatorScreenParams<ExamplesStackParamList>,
  { screen: ScreenNames; params?: undefined }
>;

export type Example = {
  testID: string;
  title: string;
  info: ExampleScreen;
  icons: string;
};
