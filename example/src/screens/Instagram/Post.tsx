import { useNavigation } from "@react-navigation/native";
import { useRef, useState } from "react";
import {
  Image,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Reanimated, {
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";
import { Portal } from "react-native-teleport";
import Video, { type OnProgressData, ViewType } from "react-native-video";

import { ScreenNames } from "../../constants/screenNames";

import SocialSection from "./components/SocialSection";
import {
  ASPECT_RATIO,
  CARD_HEIGHT,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  VIDEO_HEIGHT,
} from "./constants";
import { useTransition } from "./hooks/useTransition";

import type { PostType } from "./posts";
import type { ExamplesStackNavigation } from "../../navigation/ExamplesStack";
import type { ComponentRef } from "react";

type PostProps = {
  post: PostType;
  active: boolean;
};

const Post = ({ post, active }: PostProps) => {
  const videoRef = useRef<ComponentRef<typeof View>>(null);
  const [hasPlayed, setHasPlayed] = useState(false);
  // transition
  const shouldMove = useTransition((state) => state.id === post.id);
  const setId = useTransition((state) => state.setId);
  const progress = useTransition((state) => state.progress);
  const goToReels = useTransition((state) => state.goToReels);
  const destination = useTransition((state) =>
    shouldMove ? state.destination : undefined,
  );
  const y = useTransition((state) => (shouldMove ? state.y : 0));
  // other
  const navigation = useNavigation<ExamplesStackNavigation>();

  const onProgress = ({ currentTime }: OnProgressData) => {
    if (currentTime > 0) {
      setHasPlayed(true);
    }
  };

  const onPress = () => {
    if (post.photo) {
      // photos are not part of reels
      return;
    }
    setId(post.id);
    videoRef.current?.measureInWindow((_x, _y) => {
      navigation.navigate(ScreenNames.INSTAGRAM_REELS, { post });
      goToReels(_y);
    });
  };

  const frame = useAnimatedStyle(
    () => ({
      height: shouldMove
        ? interpolate(progress.value, [0, 1], [VIDEO_HEIGHT, SCREEN_HEIGHT])
        : VIDEO_HEIGHT,
      transform: [
        {
          translateY: shouldMove
            ? interpolate(progress.value, [0, 1], [0, -y])
            : 0,
        },
      ],
    }),
    [shouldMove, y],
  );

  return (
    <View style={{ height: CARD_HEIGHT }}>
      <TouchableWithoutFeedback
        testID={post.video && !hasPlayed ? undefined : `post-${post.id}`}
        onPress={onPress}
      >
        <View ref={videoRef} style={styles.container}>
          <Portal hostName={shouldMove ? destination : undefined}>
            {/* The parent touchable owns presses; native video views must not consume them. */}
            <Reanimated.View
              pointerEvents="none"
              style={[{ width: "100%" }, frame]}
            >
              {post.video && (
                <Video
                  repeat
                  controls={false}
                  paused={!active}
                  resizeMode="cover"
                  source={{ uri: post.video }}
                  style={[styles.video, { top: shouldMove ? y : 0 }]}
                  viewType={ViewType.TEXTURE}
                  onProgress={hasPlayed ? undefined : onProgress}
                />
              )}
              {post.photo && (
                <Image
                  source={{ uri: post.photo }}
                  style={{
                    height: VIDEO_HEIGHT,
                    width: SCREEN_WIDTH,
                    aspectRatio: ASPECT_RATIO,
                    position: "relative",
                  }}
                />
              )}
            </Reanimated.View>
          </Portal>
        </View>
      </TouchableWithoutFeedback>
      <SocialSection post={post} />
    </View>
  );
};

export default Post;

const styles = StyleSheet.create({
  // preserve content space when view teleported, so that scroll position remains unchanged
  // and we accidentally don't switch another video to play
  container: {
    height: VIDEO_HEIGHT,
    width: "100%",
  },
  video: {
    flex: 1,
    position: "relative",
    objectFit: "cover",
  },
});
