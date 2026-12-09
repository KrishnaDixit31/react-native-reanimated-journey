import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

//! i have "react-native-reanimated": "4.5.1" and Transition Callbacks Available from 4.6.0 and above version.
//? this code not work here.

const TransitionCallbacks = () => {
  const [expanded, setExpanded] = useState(false);
  const [log, setLog] = useState([]);

  const record = (name) => setLog((entries) => [name, ...entries]);

  return (
    <View style={styles.container}>
      <Text>TransitionCallbacks</Text>

      <Pressable onPress={() => setExpanded((value) => !value)}>
        <Animated.View
          style={[
            styles.box,
            { width: expanded ? 220 : 100 },
            { transitionProperty: "width", transitionDuration: 2000 },
          ]}
          onCSSTransitionRun={(event) => record(`run: ${event.propertyName}`)}
          onCSSTransitionStart={(event) =>
            record(`start: ${event.propertyName}`)
          }
          onCSSTransitionEnd={(event) => record(`end: ${event.propertyName}`)}
          onCSSTransitionCancel={(event) =>
            record(`cancel: ${event.elapsedTime.toFixed(2)}s`)
          }
        >
          <Text style={styles.label}>Tap twice, fast</Text>
        </Animated.View>
      </Pressable>

      <View style={styles.log}>
        {log.map((entry, index) => (
          <Text key={index} style={styles.entry}>
            {entry}
          </Text>
        ))}
      </View>
    </View>
  );
};

export default TransitionCallbacks;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
  },
  box: {
    alignItems: "center",
    backgroundColor: "#82cab2",
    borderRadius: 16,
    height: 72,
    justifyContent: "center",
  },
  label: { color: "#f8f9ff", fontWeight: "600" },
  log: { alignItems: "center", height: 80 },
  entry: { color: "#888", fontFamily: "monospace", fontSize: 13 },
});
