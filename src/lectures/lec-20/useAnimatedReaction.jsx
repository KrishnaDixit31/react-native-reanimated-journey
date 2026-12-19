import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedReaction,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { runOnJS } from "react-native-worklets";

const INITIAL_WIDTH = 120;
const HEIGHT = 120;

const UseAnimatedReaction = () => {
  const width = useSharedValue(INITIAL_WIDTH);
  const [text, setText] = useState(INITIAL_WIDTH);

  const handlePress = () => {
    width.value = withSpring(width.value + 50);
  };

  const handleReset = () => {
    width.value = withSpring((width.value = INITIAL_WIDTH));
  };

  useAnimatedReaction(
    () => width.value,
    (curr, prev) => {
      //   const measurement = measure(animatedRef);

      if (curr !== null) {
        // UI Thread se setText function ko JS Thread par execute karo aur current width ki value pass kar do.
        runOnJS(setText)(Math.floor(curr));
      }
    },
  );

  return (
    <View style={styles.container}>
      <Text>UseAnimatedReaction</Text>
      <Animated.View style={{ ...styles.box, width }} />
      <Text style={styles.label}>Width: {text}</Text>
      <Button title="click me" onPress={handlePress} />
      <Button title="reset" onPress={handleReset} />
    </View>
  );
};

export default UseAnimatedReaction;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  box: {
    height: HEIGHT,
    backgroundColor: "tomato",
    borderRadius: 20,
  },
  label: {
    fontSize: 24,
    fontWeight: "600",
    color: "tomato",
  },
});
