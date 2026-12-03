import { StyleSheet, Text, View } from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDecay,
} from "react-native-reanimated";

const SIZE = 120;
const BOUNDARY_OFFSET = 50;

const Gestures = () => {
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);
  const width = useSharedValue(0);
  const height = useSharedValue(0);

  const onLayout = (event) => {
    width.value = event.nativeEvent.layout.width;
    height.value = event.nativeEvent.layout.height;
  };

  const pan = Gesture.Pan()
    .onBegin(() => {
      console.log("1. Touch detected");
    })
    .onStart(() => {
      console.log("2. Pan activated");
    })
    .onChange((event) => {
      offsetX.value += event.changeX;
      offsetY.value += event.changeY;
    })
    .onEnd((event) => {
      console.log("3. Gesture successfully ended");
      offsetX.value = withDecay({
        velocityX: event.velocityX,
        rubberBandEffect: true,
        clamp: [
          -(width.value / 2) + SIZE / 2 + BOUNDARY_OFFSET,
          width.value / 2 - SIZE / 2 - BOUNDARY_OFFSET,
        ],
      });
      offsetY.value = withDecay({
        velocityY: event.velocityY,
        rubberBandEffect: true,
        clamp: [
          -(height.value / 2) + SIZE / 2 + BOUNDARY_OFFSET,
          height.value / 2 - SIZE / 2 - BOUNDARY_OFFSET,
        ],
      });
    })
    .onFinalize(() => {
      console.log("4. Gesture finalized");
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offsetX.value }, { translateY: offsetY.value }],
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <Text>Handling Gestures</Text>
      <View onLayout={onLayout} style={styles.wrapper}>
        <GestureDetector gesture={pan}>
          <Animated.View style={[styles.circle, animatedStyle]} />
        </GestureDetector>
      </View>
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
  wrapper: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "black",
  },
  circle: {
    width: SIZE,
    height: SIZE,
    backgroundColor: "violet",
    borderRadius: SIZE / 2,
  },
  btnConatiner: {
    marginTop: 200,
    gap: 10,
    flexDirection: "row",
  },
});
