import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated, { Easing, Keyframe } from "react-native-reanimated";

const KeyFrameAnim = () => {
  const [start, setStart] = useState(false);

  const enterAnim = new Keyframe({
    0: {
      opacity: 0,
      transform: [
        { translateY: 50 },
        { rotate: "820deg" },
        { skewX: "0deg" },
        { scale: 0 },
      ],
    },
    50: {
      opacity: 0.5,
      transform: [
        { translateY: 25 },
        { rotate: "-180deg" },
        { skewX: "30deg" },
        { scale: 0.5 },
      ],
    },
    100: {
      opacity: 1,
      transform: [
        { translateY: 0 },
        { rotate: "0deg" },
        { skewX: "0deg" },
        { scale: 1 },
      ],
    },
  }).duration(1000);

  const exitingAnim = new Keyframe({
    0: {
      opacity: 1,
      transform: [{ translateY: 0 }, { rotateZ: "0deg" }],
    },
    10: {
      opacity: 1,
      transform: [{ translateY: 25 }, { rotateZ: "0deg" }],
      easing: Easing.exp,
    },
    50: {
      opacity: 0.5,
      transform: [{ translateY: -100 }, { rotateZ: "60deg" }],
    },
    100: {
      opacity: 0,
      transform: [{ translateY: -300 }, { rotateZ: "120deg" }],
    },
  }).duration(1000);

  return (
    <View style={styles.container}>
      <Text>Keyframe animations</Text>
      <View style={styles.content}>
        {start && (
          <Animated.View
            entering={enterAnim}
            exiting={exitingAnim}
            style={styles.box}
          ></Animated.View>
        )}
      </View>
      <Button title="Animate Box" onPress={() => setStart(!start)} />
    </View>
  );
};

export default KeyFrameAnim;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  content: {
    height: "150",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: "#e3b643",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
});
