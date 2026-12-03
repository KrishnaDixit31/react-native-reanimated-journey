import { StyleSheet, Text } from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const Gestures = () => {
  const pressed = useSharedValue(false);

  const tap = Gesture.Tap()
    .onBegin(() => {
      pressed.value = true;
    })
    .onFinalize(() => {
      pressed.value = false;
    });

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: pressed.value ? "#FFE04B" : "#B58DF1",
    transform: [{ scale: withTiming(pressed.value ? 1.2 : 1) }],
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <Text>Handling Gestures</Text>
      <GestureDetector gesture={tap}>
        <Animated.View style={[styles.circle, animatedStyle]} />
      </GestureDetector>
    </GestureHandlerRootView>
  );
};

export default Gestures;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  circle: {
    width: 100,
    height: 100,
    backgroundColor: "violet",
    borderRadius: 50,
  },
  btnConatiner: {
    marginTop: 200,
    gap: 10,
    flexDirection: "row",
  },
});
