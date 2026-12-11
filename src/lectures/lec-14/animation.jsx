import { StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

const pulse = {
  from: {
    transform: [{ scale: 0.6 }, { rotateZ: "-15deg" }],
  },
  to: {
    transform: [{ scale: 1.2 }, { rotateZ: "15deg" }],
  },
};

const Animation = () => {
  return (
    <View style={styles.container}>
      <Text>First Animation</Text>
      <Animated.View
        style={[
          styles.box,
          {
            animationName: pulse,
            animationDuration: "1s",
            animationIterationCount: "infinite",
            animationTimingFunction: "ease-in-out",
            animationDirection: "alternate",
          },
        ]}
      />
    </View>
  );
};

export default Animation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
  },
  box: {
    height: 120,
    width: 120,
    backgroundColor: "#fa7f7c",
    margin: 64,
  },
});
