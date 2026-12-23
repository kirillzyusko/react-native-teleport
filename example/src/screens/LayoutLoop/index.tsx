import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Portal, PortalHost } from "react-native-teleport";

// A lot to lay out: Yoga goes through every cell when the width of their
// wrapper changes. No cell moves and neither the wrapper nor the cells have a
// native view, so the UI thread has nothing to mount and the screen looks idle.
const cells = Array.from({ length: 3000 }, (_, index) => (
  <View key={index} style={{ width: 10, height: 10 }} />
));

export default function LayoutLoop() {
  const [tick, setTick] = useState(0);

  // The screen lays itself out all the time. It is driven by an effect and
  // not by a timer: Android pauses JS timers together with the activity, and
  // the layout has to go on while the surface stops.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the endless re-render is what this fixture is for
    setTick((current) => current + 1);
  }, [tick]);

  return (
    <View style={styles.container}>
      <Portal hostName="layout-loop">
        <Text>Teleported</Text>
      </Portal>
      <View style={styles.grid}>
        <View style={[styles.cells, { width: 300 + (tick % 2) }]}>{cells}</View>
      </View>
      <View style={styles.host}>
        <PortalHost name="layout-loop" />
      </View>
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
  },
});
