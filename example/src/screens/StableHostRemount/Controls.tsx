import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

import { useSetHostName } from "./HostProvider";
import { PARKED_HOST, SLOT_HOST } from "./hostName";

import type { StableHostRemountParamList } from "./navigation";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

type Props = NativeStackScreenProps<StableHostRemountParamList, "Landing">;

export default function Controls({ navigation }: Props) {
  const setHostName = useSetHostName();
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const runRepro = async () => {
    setRunning(true);
    setCompleted(false);

    for (let i = 0; i < 15; i++) {
      // Each new screen must reclaim the same portal before the next pop.
      setHostName(SLOT_HOST);
      navigation.push("Screen");
      await wait(400);
      navigation.goBack();
      setHostName(PARKED_HOST);
      await wait(400);
    }

    setRunning(false);
    setCompleted(true);
  };

  return (
    <View style={styles.screen} testID="repro_controls">
      <Button
        disabled={running}
        testID="repro_run"
        title={running ? "Running repro" : "Run repro"}
        onPress={runRepro}
      />
      {completed && (
        <Text style={styles.completed} testID="repro_complete">
          Completed without crash
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
  },
  completed: {
    marginTop: 16,
  },
});
