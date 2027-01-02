import { useState } from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Portal } from "react-native-teleport";

function Player() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { top } = useSafeAreaInsets();

  const player = (
    <Pressable
      style={styles.player}
      testID="orientation_toggle"
      onPress={() => setIsFullscreen((value) => !value)}
    >
      <Text style={styles.title}>Orientation</Text>
      <Text style={styles.subtitle}>
        {isFullscreen ? "Fullscreen" : "Tap to enter fullscreen"}
      </Text>
      <Text
        style={[styles.rightEdge, isFullscreen && { top: top + 8 }]}
        testID="orientation_right_edge"
      >
        RIGHT EDGE
      </Text>
    </Pressable>
  );

  return (
    <Portal hostName={isFullscreen ? "root" : undefined} style={styles.portal}>
      {player}
    </Portal>
  );
}

export default function Orientation() {
  // Keep these dimensions outside Player so toggling fullscreen does not read
  // them again. This matches the issue https://github.com/kirillzyusko/react-native-teleport/issues/156 repro.
  const { height, width } = Dimensions.get("screen");
  const containerStyle = { height: height * 0.8, width };

  return (
    <View style={styles.screen}>
      <View style={[styles.container, containerStyle]}>
        <Player />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { maxHeight: "100%", padding: 12 },
  player: {
    alignItems: "center",
    backgroundColor: "#2563eb",
    borderColor: "#000",
    borderWidth: StyleSheet.hairlineWidth,
    height: "100%",
    justifyContent: "center",
    width: "100%",
  },
  portal: { flex: 1, height: "100%" },
  rightEdge: {
    color: "#fff",
    fontSize: 10,
    opacity: 0.7,
    position: "absolute",
    right: 8,
    top: 8,
  },
  screen: { flex: 1 },
  subtitle: { color: "#fff", fontSize: 16, marginTop: 8, opacity: 0.85 },
  title: { color: "#fff", fontSize: 28, fontWeight: "700" },
});
