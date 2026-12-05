import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

const COLORS = ["#fa7f7c", "#b58df1", "#87cce8"];

const TransitionDelay = () => {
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
                  transform: [{ rotateZ: toggle ? "0deg" : "180deg" }],
                  transitionProperty: ["transform"],
                  transitionDuration: 300,
                  transitionDelay: 80 * id,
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

export default TransitionDelay;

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
