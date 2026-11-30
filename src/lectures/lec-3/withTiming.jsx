import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const duration = 2000;

const WithTiming = () => {
  const translateX = useSharedValue(100);
  const linear = useSharedValue(100);

  useEffect(() => {
    // Constant speed
    linear.value = withRepeat(
      withTiming(-100, {
        duration,
        easing: Easing.linear,
      }),
      -1,
      true,
    );
    // Slow start, fast middle, slow end
    translateX.value = withRepeat(
      withTiming(-100, {
        duration,
        easing: Easing.inOut(Easing.quad),
      }),
      -1, // Infinite repetitions
      true, // Reverse direction after each repetition
    );
  }, []);

  const animatedInOut = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: translateX.value,
      },
    ],
  }));
  const animatedLinear = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: linear.value,
      },
    ],
  }));

  return (
    <View style={styles.container}>
      <Text>WithTiming Animation</Text>
      <Animated.View style={[styles.box, animatedInOut]}>
        <Text style={styles.Text}>InOut</Text>
      </Animated.View>
      <Animated.View style={[styles.box, animatedLinear]}>
        <Text style={styles.Text}>Linear</Text>
      </Animated.View>
    </View>
  );
};

export default WithTiming;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  box: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: "violet",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  Text: {
    fontSize: 18,
    color: "violet",
  },
});
