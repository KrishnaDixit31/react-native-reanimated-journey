import { Button, StyleSheet, Text, View } from "react-native";

import { useState } from "react";
import Animated from "react-native-reanimated";

const change = {
  from: {
    width: 120,
    backgroundColor: "#ffe780",
  },
  to: {
    width: 240,
    backgroundColor: "#b58df1",
  },
};

const AnimationPlayState = () => {
  const [toggle, SetToggle] = useState(false);

  return (
    <View style={styles.container}>
      <Text>animationPlayState lets you play and pause the animation</Text>
      <Animated.View
        style={[
          styles.box,
          {
            animationName: change,
            animationDuration: "1s",
            animationIterationCount: "infinite",
            animationDirection: "alternate",
            animationPlayState: toggle ? "paused" : "running",
          },
        ]}
      />

      <Button
        onPress={() => SetToggle((prev) => !prev)}
        title={toggle ? "play" : "pause"}
      />
    </View>
  );
};

export default AnimationPlayState;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    paddingHorizontal: 12,
  },
  box: {
    height: 120,
    width: 120,
    marginVertical: 64,
  },
});
