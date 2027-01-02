import {
  type PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { StyleSheet, View } from "react-native";
import { Portal } from "react-native-teleport";

import { SLOT_HOST } from "./hostName";

const HostContext = createContext<(name: string) => void>(() => {});

export const useSetHostName = () => useContext(HostContext);

export default function HostProvider({ children }: PropsWithChildren) {
  const [hostName, setHostName] = useState(SLOT_HOST);
  const [redrawNudge, setRedrawNudge] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setRedrawNudge((n) => n + 1), 150);

    return () => clearTimeout(timer);
  }, [hostName]);

  return (
    <HostContext.Provider value={setHostName}>
      {children}
      <Portal hostName={hostName} style={styles.parked}>
        <View style={redrawNudge % 2 === 0 ? styles.drawn : styles.redrawn}>
          <View style={styles.teleported} testID="repro_teleported" />
        </View>
      </Portal>
    </HostContext.Provider>
  );
}

const styles = StyleSheet.create({
  drawn: {
    opacity: 1,
  },
  parked: {
    position: "absolute",
    top: 2000,
    left: 0,
    width: 240,
    height: 120,
  },
  redrawn: {
    opacity: 0.999,
  },
  teleported: {
    width: 240,
    height: 120,
    borderRadius: 8,
    backgroundColor: "crimson",
  },
});
