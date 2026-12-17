import { useEffect } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const Interpolate = () => {
  const { width } = useWindowDimensions();
  const progress = useSharedValue(width / 2);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.get(), [-width / 2, width / 2], [0, 1]),
    transform: [{ translateX: progress.get() }],
  }));

  const animateColor = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [-width / 2, width / 2],
      ["tomato", "green"],
    ),
  }));

  useEffect(() => {
    progress.set(
      withRepeat(withTiming(-width / 2, { duration: 1700 }), -1, true),
    );
  }, [width]);

  return (
    <View style={styles.container}>
      <Text>Interpolate</Text>
      <Animated.View style={[styles.box1, animatedStyle]} />
      <Animated.View style={[styles.box2, animateColor]}></Animated.View>
    </View>
  );
};

export default Interpolate;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  box1: {
    height: 120,
    width: 120,
    backgroundColor: "tomato",
    borderRadius: 20,
  },
  box2: {
    height: 120,
    width: 120,
    borderRadius: 20,
  },
});
