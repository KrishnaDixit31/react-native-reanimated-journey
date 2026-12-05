import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

const COLORS = ["#fa7f7c", "#b58df1", "#87cce8"];

const TransitionDuration = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <View style={styles.container}>
      <Text>CSS TransitionDuration</Text>
      <View style={styles.boxContainer}>
        {COLORS.map((color, id) => {
          return (
            <Animated.View
              key={id}
              style={[
                styles.box,
                {
                  flex: 1,
                  backgroundColor: color,
                  transform: [{ rotateY: toggle ? "0deg" : "180deg" }],
                  borderRadius: toggle ? 16 : 0,
                  transitionProperty: ["transform", "borderRadius"],
                  transitionDuration: [400 * id + 500, "0.5s"],
                },
              ]}
            />
          );
        })}
      </View>
      <Button title="Toggle" onPress={() => setToggle((prev) => !prev)} />
    </View>
  );
};

export default TransitionDuration;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
  },
  boxContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    marginHorizontal: 16,
  },
  box: {
    height: 120,
  },
});
