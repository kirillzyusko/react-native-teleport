import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Portal } from "react-native-teleport";

import BottomSheetContainer from "./sheet";
import Slider from "./slider";

export default function BottomSheet() {
  const [isVisible, setVisible] = useState(false);

  return (
    <>
      <View style={styles.flex1}>
        <View style={styles.flex2} />
        <View style={styles.flex1}>
          <View style={styles.row}>
            <View style={styles.column} />
            <TouchableOpacity
              style={styles.button}
              testID="open_bottom_sheet"
              onPress={() => setVisible(true)}
            >
              <Portal hostName="root">
                <BottomSheetContainer visible={isVisible}>
                  <SafeAreaView edges={["bottom"]} style={styles.bottomSheet}>
                    <TouchableOpacity
                      testID="close_bottom_sheet"
                      onPress={() => setVisible(false)}
                    >
                      <Text style={styles.close}>Close</Text>
                    </TouchableOpacity>
                    <Slider />
                    <Text style={styles.title} testID="bottom_sheet_title">
                      Sheet
                    </Text>
                  </SafeAreaView>
                </BottomSheetContainer>
              </Portal>
            </TouchableOpacity>
            <View style={styles.column} />
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
  },
  column: {
    flex: 1,
    backgroundColor: "black",
  },
  row: {
    height: 50,
    flexDirection: "row",
  },
  button: {
    width: 20,
    backgroundColor: "#3c3c3c",
  },
  bottomSheet: {
    padding: 16,
    backgroundColor: "green",
  },
  close: {
    userSelect: "none",
  },
  title: {
    fontSize: 32,
  },
});
