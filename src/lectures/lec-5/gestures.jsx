import { StyleSheet, Text } from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const Gestures = () => {
  const pressed = useSharedValue(false);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const pan = Gesture.Pan()
    .onBegin(() => {
      pressed.value = true;
    })
    .onChange((event) => {
      offsetX.value = event.translationX;
      offsetY.value = event.translationY;
    })
    .onFinalize(() => {
      offsetX.value = withSpring(0);
      offsetY.value = withSpring(0);
      pressed.value = false;
    });

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: pressed.value ? "#FFE04B" : "#B58DF1",
    transform: [
      { translateX: offsetX.value },
      { translateY: offsetY.value },
      { scale: withTiming(pressed.value ? 1.2 : 1) },
    ],
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <Text>Handling Gestures</Text>
      <GestureDetector gesture={pan}>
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
