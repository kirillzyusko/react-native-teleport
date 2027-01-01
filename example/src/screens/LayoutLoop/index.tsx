import { useEffect, useState } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import { Portal, PortalHost } from "react-native-teleport";

// A lot to lay out: Yoga goes through every cell when the width of their
// wrapper changes. No cell moves and neither the wrapper nor the cells have a
// native view, so the UI thread has nothing to mount and the screen looks idle.
const cells = Array.from({ length: 3000 }, (_, index) => (
  <View key={index} style={{ width: 10, height: 10 }} />
));

export default function LayoutLoop() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const nextLayout = () => setTick((current) => current + 1);

    // Android pauses timers with the activity. Keep laying out the portal
    // while the surface stops, even when there are no animation frames.
    if (Platform.OS === "android") {
      nextLayout();

      return;
    }

    // Leave time for the back button to run between layout passes.
    const frame = requestAnimationFrame(nextLayout);

    return () => cancelAnimationFrame(frame);
  }, [tick]);

  return (
    <View style={styles.container}>
      <Portal hostName="layout-loop">
        <Text>Teleported</Text>
      </Portal>
      <View style={styles.grid}>
        <View style={[styles.cells, { width: 300 + (tick % 2) }]}>{cells}</View>
      </View>
      <PortalHost name="layout-loop" style={styles.host} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  grid: {
    width: 310,
    backgroundColor: "teal",
  },
  cells: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  host: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    height: 20,
  },
});
