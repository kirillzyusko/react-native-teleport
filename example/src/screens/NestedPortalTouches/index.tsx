import { useState } from "react";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";
import { Portal, PortalHost } from "react-native-teleport";

const HOST = "nested-portal-touches";

export default function NestedPortalTouches() {
  const [isOpen, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Button
        testID="nested-portal-touches-open"
        title="Open sheet"
        onPress={() => setOpen(true)}
      />
      {isOpen && (
        <Portal hostName={HOST}>
          <Pressable
            style={styles.backdrop}
            testID="nested-portal-touches-backdrop"
            onPress={() => setOpen(false)}
          />
          {/* keep the children inside the panel, as an animated sheet would */}
          <View collapsable={false} style={styles.sheet}>
            <Text style={styles.counter}>Pressed {count} times</Text>
            <Button
              testID="nested-portal-touches-increment"
              title="Increment"
              onPress={() => setCount((value) => value + 1)}
            />
            {/* an empty portal nested in content teleported to the same host */}
            <Portal hostName={HOST} />
          </View>
        </Portal>
      )}
      <PortalHost name={HOST} style={StyleSheet.absoluteFill} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#3c3c3c60",
  },
  counter: {
    textAlign: "center",
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 16,
    paddingBottom: 48,
    backgroundColor: "white",
  },
});
