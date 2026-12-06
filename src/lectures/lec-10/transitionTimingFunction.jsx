import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated, { steps } from "react-native-reanimated";

const stepsModifiers = ["jump-start", "jump-end", "jump-none", "jump-both"];

const TransitionTimingFunction = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <View style={styles.container}>
      <Text>CSS TransitionTimingFunction</Text>
      <View style={styles.boxContainer}>
        {stepsModifiers.map((step) => {
          return (
            <Animated.View
              key={step}
              style={[
                styles.box,
                {
                  width: toggle ? "100%" : 100,
                  backgroundColor: "violet",
                  transitionProperty: "width",
                  transitionDuration: "3s",
                  //   transitionTimingFunction: "linear",
                  transitionTimingFunction: steps(5, step),
                },
              ]}
            >
              <Text style={styles.label}>{step}</Text>
            </Animated.View>
          );
        })}
      </View>
      <Button title="Toggle" onPress={() => setToggle((prev) => !prev)} />
    </View>
  );
};

export default TransitionTimingFunction;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
  },
  boxContainer: {
    width: "100%",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    marginHorizontal: 16,
  },
  box: {
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: "#fff",
    fontWeight: "bold",
  },
});
