import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
} from "react-native-reanimated";

const WithSpring = () => {
  const translateX = useSharedValue(100);
  const heavy = useSharedValue(100);

  useEffect(() => {
    heavy.value = withRepeat(
      withSpring(-100, {
        mass: 10,
        damping: 40,
        // overshootClamping: true,
      }),
      -1,
      true,
    );
    translateX.value = withRepeat(
      withSpring(-100),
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
        translateX: heavy.value,
      },
    ],
  }));

  return (
    <View style={styles.container}>
      <Text>WithSpring Animation</Text>
      <Animated.View style={[styles.box, animatedInOut]}>
        <Text style={styles.Text}>Default</Text>
      </Animated.View>
      <Animated.View style={[styles.box, animatedLinear]}>
        <Text style={styles.Text}>Heavy</Text>
      </Animated.View>
    </View>
  );
};

export default WithSpring;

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
