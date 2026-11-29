import { Button, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

export default function AnimatedStyle() {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const handleRight = () => {
    translateX.value += 50;
  };
  const handleLeft = () => {
    translateX.value -= 50;
  };
  const handleUp = () => {
    translateY.value -= 50;
  };
  const handleDown = () => {
    translateY.value += 50;
  };

  const handleRefresh = () => {
    translateX.value = 0;
    translateY.value = 0;
  };

  const animationStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: withSpring(translateX.value * 2),
      },
      {
        translateY: withSpring(translateY.value * 2),
      },
    ],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, animationStyle]} />
      <View style={styles.btnConatiner}>
        <Button onPress={handleLeft} title="left" />
        <Button onPress={handleRight} title="right" />
        <Button onPress={handleUp} title="up" />
        <Button onPress={handleDown} title="down" />
      </View>

      <Button onPress={handleRefresh} title="refresh" />
    </View>
  );
}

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
    backgroundColor: "violet",
    borderRadius: 10,
  },
  btnConatiner: {
    marginTop: 200,
    gap: 10,
    flexDirection: "row",
  },
});
